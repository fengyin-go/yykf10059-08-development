import test from 'node:test'
import assert from 'node:assert/strict'

import { allRowsSync, saveRows, readMobileInbox, writeMobileInbox } from '@/data/local-store'
import { SEED_ROWS } from '@/data/seed'
import type { EntryRow, MobileInboxItem } from '@/data/types'
import { runAction, createEntry } from '@/api/local-service'
import {
  reopenDefectFromPhoto,
  confirmOnSite,
  closeReinspection,
  attachLateEvidence,
  submitFieldObservation,
  saveReinspectionOpinion,
  ingestMobileInbox,
  getDowntimeLedgerView,
  getTicketEvidence,
  listReinspectionTickets,
} from '@/api/reinspection-service'
import { assessEvidence, downtimeLedger } from '@/domain/reinspection'

// 每个用例前重置为播种快照：node 环境下写入走 local-store 的内存缓存。
// 保留第1轮已结案单（含实地压力试验 PT-R1-0301），移除演示用的未结案第2轮单，
// 由各用例自行复开。
async function resetStore(): Promise<void> {
  const all: Record<string, EntryRow[]> = JSON.parse(JSON.stringify(SEED_ROWS))
  all.reinspection = all.reinspection.filter((row) => Number(row.id) === 1)
  for (const [key, rows] of Object.entries(all)) {
    await saveRows(key, rows)
  }
  writeMobileInbox([])
}

function reopenInput(overrides: Partial<Parameters<typeof reopenDefectFromPhoto>[0]> = {}) {
  return {
    defectId: 3,
    photoKey: 'PHOT-MOB-test0001',
    note: '法兰密封面复发渗漏',
    operator: '吴新',
    ...overrides,
  }
}

async function openRound2(): Promise<{ ticketId: number; round: number }> {
  const result = await reopenDefectFromPhoto(reopenInput())
  assert.equal(result.ok, true, result.message)
  assert.equal(result.round, 2)
  return { ticketId: result.ticketId!, round: result.round! }
}

test('1. 只有已结案缺陷能复开；未结案缺陷复开被拒', async () => {
  await resetStore()
  const rejected = await reopenDefectFromPhoto(reopenInput({ defectId: 1, photoKey: 'PHOT-MOB-x1' }))
  assert.equal(rejected.ok, false)
  assert.match(rejected.message, /只有已结案缺陷才能凭复发照片复开/)

  const ok = await reopenDefectFromPhoto(reopenInput())
  assert.equal(ok.ok, true)
  const defects = allRowsSync().defect
  const defect3 = defects.find((row) => Number(row.id) === 3)!
  assert.equal(defect3['当前轮次'], 2)
  assert.equal(defect3['复发标记'], '复发待复检')
})

test('2. 同一张复发照片重复提交只产生一张复检单（幂等）', async () => {
  await resetStore()
  const first = await reopenDefectFromPhoto(reopenInput())
  const again = await reopenDefectFromPhoto(reopenInput())
  assert.equal(first.ok, true)
  assert.equal(again.ok, false)
  assert.equal(again.ticketId, first.ticketId)
  const tickets = await listReinspectionTickets()
  assert.equal(tickets.filter((ticket) => ticket['复发照片'] === 'PHOT-MOB-test0001').length, 1)
})

test('3. 不同照片在未结案时也不能并行开第二张；结案后可开下一轮', async () => {
  await resetStore()
  const first = await reopenDefectFromPhoto(reopenInput())
  const second = await reopenDefectFromPhoto(reopenInput({ photoKey: 'PHOT-MOB-other002' }))
  assert.equal(second.ok, false)
  assert.match(second.message, /未结案/)

  await confirmOnSite(first.ticketId!, { inspector: '吴新' })
  const closed = await closeReinspection(first.ticketId!, '复检合格')
  assert.equal(closed.ok, true)

  const next = await reopenDefectFromPhoto(reopenInput({ defectId: 3, photoKey: 'PHOT-MOB-other002' }))
  assert.equal(next.ok, true)
  assert.equal(next.round, 3)
})

test('4. 另一个不同缺陷不会被同一张照片一同复开', async () => {
  await resetStore()
  const forDefect3 = await reopenDefectFromPhoto(reopenInput({ defectId: 3, photoKey: 'PHOT-MOB-shared' }))
  const forDefect4 = await reopenDefectFromPhoto(reopenInput({ defectId: 4, photoKey: 'PHOT-MOB-shared' }))
  assert.equal(forDefect3.ok, true)
  assert.equal(forDefect4.ok, true)
  const tickets = await listReinspectionTickets()
  const d3 = tickets.filter((ticket) => Number(ticket['关联缺陷']) === 3)
  const d4 = tickets.filter((ticket) => Number(ticket['关联缺陷']) === 4)
  assert.equal(d3.length, 2) // 播种1张 + 新开1张
  assert.equal(d4.length, 1) // 仅新开1张
  assert.equal(d4[0]['轮次'], 2)
})

test('5. 复开结果回写接班清单，旧轮交接不被改写', async () => {
  await resetStore()
  const before = allRowsSync().handover.find((row) => Number(row.id) === 3)!
  const beforeText = String(before['未完成项'])
  const result = await reopenDefectFromPhoto(reopenInput())
  assert.equal(result.ok, true)
  const handovers = allRowsSync().handover
  assert.equal(String(handovers.find((row) => Number(row.id) === 3)!['未完成项']), beforeText)
  const current = handovers.find((row) => Number(row.id) === 4)!
  assert.match(String(current['未完成项']), /第2轮.*待现场确认/)
})

test('6. 旧轮签字不能替新轮结案：无本轮现场确认直接结案被拒', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  // 待现场确认状态下结案先被状态守卫拦截。
  const rejectedEarly = await closeReinspection(ticketId, '尝试用上一轮签字结案')
  assert.equal(rejectedEarly.ok, false)

  // 即使单据被推进到待结案，只要本轮没有现场签字，仍不允许结案。
  const rows = allRowsSync().reinspection
  const index = rows.findIndex((row) => Number(row.id) === ticketId)
  rows[index] = { ...rows[index], status: '待结案', ['现场确认人']: '' }
  await saveRows('reinspection', rows)
  const rejected = await closeReinspection(ticketId, '尝试用上一轮签字结案')
  assert.equal(rejected.ok, false)
  assert.match(rejected.message, /本轮尚无现场确认签字/)

  // 通用 runAction 对复检模块的绕过同样被拦截。
  const generic = await runAction('reinspection', ticketId, '复检结案')
  assert.equal(generic.ok, false)
  const genericCreate = await createEntry('reinspection', { ['关联缺陷']: '3', ['轮次']: '2', ['复发照片']: 'x' })
  assert.equal(genericCreate.ok, false)
})

test('7. 旧轮凭据上的动作被轮次守卫拦截', async () => {
  await resetStore()
  await openRound2()
  const oldTicketId = 1 // 播种的第1轮已结案单
  assert.equal((await closeReinspection(oldTicketId, 'x')).ok, false)
  assert.equal((await confirmOnSite(oldTicketId, { inspector: '谁' })).ok, false)
  assert.equal((await saveReinspectionOpinion(oldTicketId, '改旧单')).ok, false)
  assert.equal((await attachLateEvidence(oldTicketId, { testNo: 'PT-1', testType: '压力试验', sufficient: true, summary: 'x' })).ok, false)
  assert.equal((await submitFieldObservation(oldTicketId, '观察', '吴新')).ok, false)
})

test('8. 旧轮充分压力试验可被新轮引用，本轮免第二次停机；台账实际只占一次', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  // 上一班迟到回执：压力试验足以判清原漏点。
  const attached = await attachLateEvidence(ticketId, {
    testNo: 'PT-R1-0301', testType: '压力试验', sourceRound: 1, sufficient: true,
    summary: '迟到回执数据充分',
  })
  assert.equal(attached.ok, true)
  const tickets = allRowsSync().reinspection
  const round2 = tickets.find((row) => Number(row.id) === ticketId)!
  const assessment = assessEvidence(round2, tickets)
  // 旧轮实地试验与迟到凭据里都有 PT-R1-0301；至少存在一条可引用记录。
  const usable = assessment.priorTests.find((item) => item.testNo === 'PT-R1-0301' && item.reusable)
  assert.ok(usable)
  const confirmed = await confirmOnSite(ticketId, { inspector: '吴新', citedTestNo: 'PT-R1-0301' })
  assert.equal(confirmed.ok, true, confirmed.message)
  const updated = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId)!
  assert.equal(updated['停机占用次数'], 0)
  assert.equal(updated['现场确认人'], '吴新')

  const ledger = await getDowntimeLedgerView()
  const entry = ledger.find((row) => row.testNo === 'PT-R1-0301')!
  assert.equal(entry.actualDowntime, 1)
  assert.deepEqual(entry.citedBy.map((cite) => cite.round), [2])
})

test('9. 不引用旧轮试验时，本轮必须到场且记账一次停机', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  const confirmed = await confirmOnSite(ticketId, { inspector: '吴新', downtimeWindow: '2026-12-08 夜班窗口' })
  assert.equal(confirmed.ok, true)
  const updated = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId)!
  assert.equal(updated['停机占用次数'], 1)
  const evidence = getTicketEvidence(updated, allRowsSync().reinspection)
  assert.ok(evidence.mustAttend.some((item) => item.includes('压力试验')))
  assert.equal(evidence.downtimeNeeded, true)
})

test('10. 迟到的不充分凭据不能引用；充分凭据可引用', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  const attach = await attachLateEvidence(ticketId, {
    testNo: 'PT-LATE-WEAK',
    testType: '压力试验',
    sourceRound: 1,
    sufficient: false,
    summary: '数据不完整，无法判清原漏点',
  })
  assert.equal(attach.ok, true)
  // 登记凭据不改变单据状态。
  const stillOpen = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId)!
  assert.equal(stillOpen.status, '待现场确认')

  const rejected = await confirmOnSite(ticketId, { inspector: '吴新', citedTestNo: 'PT-LATE-WEAK' })
  assert.equal(rejected.ok, false)
  assert.match(rejected.message, /不足以判清/)

  const ok = await confirmOnSite(ticketId, { inspector: '吴新', citedTestNo: 'PT-R1-0301' })
  assert.equal(ok.ok, true)
})

test('11. 已派出复检员的独立现场观察可以交回，结案后不再接收', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  const obs = await submitFieldObservation(ticketId, '目视仍见微量渗漏', '郑检')
  assert.equal(obs.ok, true)
  await confirmOnSite(ticketId, { inspector: '吴新' })
  await closeReinspection(ticketId, '复检合格')
  const afterClose = await submitFieldObservation(ticketId, '迟到的观察', '郑检')
  assert.equal(afterClose.ok, false)
  assert.match(afterClose.message, /已结案/)
})

test('12. 复检意见暂存带轮次归属；完整流程结案后缺陷与清单同步', async () => {
  await resetStore()
  const { ticketId } = await openRound2()
  const saved = await saveReinspectionOpinion(ticketId, '切后台前写到一半的意见…')
  assert.equal(saved.ok, true)
  const stored = allRowsSync().reinspection.find((row) => Number(row.id) === ticketId)!
  assert.equal(stored['复检意见'], '切后台前写到一半的意见…')

  await confirmOnSite(ticketId, { inspector: '吴新' })
  const closed = await closeReinspection(ticketId, '更换垫片后保压合格')
  assert.equal(closed.ok, true)
  const defect = allRowsSync().defect.find((row) => Number(row.id) === 3)!
  assert.equal(defect['复发标记'], '复检已结案')
  const handover = allRowsSync().handover.find((row) => Number(row.id) === 4)!
  assert.match(String(handover['未完成项']), /已复检结案/)
})

test('13. 手机端离线复开意向由工作台接收，重复照片在接收环节同样去重', async () => {
  await resetStore()
  const items: MobileInboxItem[] = [
    {
      id: 'mob-1', kind: 'reopen', defectId: 3, photoKey: 'PHOT-MOB-inbox1',
      note: '离线复发', operator: '吴新', createdAt: Date.now(), state: '待接收',
    },
    {
      id: 'mob-2', kind: 'reopen', defectId: 3, photoKey: 'PHOT-MOB-inbox1',
      note: '同图重发', operator: '吴新', createdAt: Date.now() + 1, state: '待接收',
    },
  ]
  writeMobileInbox(items)
  const firstPass = await ingestMobileInbox()
  assert.equal(firstPass.ingested, 1)
  assert.equal(firstPass.skipped, 1) // 第二张同图被幂等拒绝
  const newTicket = allRowsSync().reinspection.find((row) => row['复发照片'] === 'PHOT-MOB-inbox1')!
  assert.ok(newTicket)

  // 已派出复检员的独立现场观察随后交回。
  writeMobileInbox([
    ...readMobileInbox(),
    {
      id: 'mob-3', kind: 'observation', ticketId: Number(newTicket.id), note: '现场独立观察', operator: '郑检',
      createdAt: Date.now() + 2, state: '待接收',
    },
  ])
  const secondPass = await ingestMobileInbox()
  assert.equal(secondPass.ingested, 1)
  const inbox = readMobileInbox()
  assert.equal(inbox.find((item) => item.id === 'mob-1')?.state, '已接收')
  assert.equal(inbox.find((item) => item.id === 'mob-2')?.state, '已忽略')
  const ticket = allRowsSync().reinspection.find((row) => Number(row.id) === Number(newTicket.id))!
  assert.match(String(ticket['现场观察']), /现场独立观察/)
})

test('14. 停机台账纯规则：多轮引用同一试验只产生一条物理停机', async () => {
  const rows: EntryRow[] = [
    { id: 1, status: '复检结案', pending: false, abnormal: false, ['关联缺陷']: 9, ['轮次']: 1, ['引用试验编号']: 'PT-X', ['试验类型']: '压力试验', ['停机窗口']: 'W1', ['停机占用次数']: 1 },
    { id: 2, status: '复检结案', pending: false, abnormal: false, ['关联缺陷']: 9, ['轮次']: 2, ['引用试验编号']: 'PT-X', ['试验类型']: '压力试验', ['停机窗口']: '', ['停机占用次数']: 0 },
    { id: 3, status: '复检结案', pending: false, abnormal: false, ['关联缺陷']: 9, ['轮次']: 3, ['引用试验编号']: 'PT-X', ['试验类型']: '压力试验', ['停机窗口']: '', ['停机占用次数']: 0 },
  ]
  const ledger = downtimeLedger(rows)
  assert.equal(ledger.length, 1)
  assert.equal(ledger[0].actualDowntime, 1)
  assert.deepEqual(ledger[0].citedBy.map((cite) => cite.round), [2, 3])
})
