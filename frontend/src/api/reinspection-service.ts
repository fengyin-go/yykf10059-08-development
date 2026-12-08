import { listRows, saveRows, enqueueOffline, putPhotoBlob, readMobileInbox, writeMobileInbox } from '@/data/local-store'
import type { ActionResult, EntryRow, MobileInboxItem } from '@/data/types'
import {
  ACTION_RULES,
  appendLine,
  assessEvidence,
  currentRound,
  downtimeLedger,
  findOpenTicket,
  findTicketByPhoto,
  formatLateEvidence,
  getDefectLifecycle,
  isDefectReopenable,
  isTicketClosed,
  isTicketCurrentRound,
  ticketRound,
  ticketsOf,
} from '@/domain/reinspection'

export type ReopenResult = ActionResult & { ticketId?: number; photoId?: number; round?: number }
export type InboxResult = ActionResult & { ticketId?: number }

// ── 内部工具 ──

function nextId(rows: EntryRow[]): number {
  return Math.max(0, ...rows.map((row) => Number(row.id) || 0)) + 1
}

function nowText(): string {
  return new Date().toISOString()
}

/** 复检单只能从专用流程创建/流转；通用入口对该模块一律拒绝。 */
export function ensureNotGeneric(key: string): ActionResult | null {
  if (key !== 'reinspection') return null
  return { ok: false, message: '缺陷复检单请走「缺陷复检」专用流程（复开/现场确认/结案），不支持通用登记' }
}

/**
 * 选择复开结果要回写的接班清单：复检单所属轮次的最新一条已确认交接；
 * 找不到已确认时退回最新一条。旧轮交接永远不被改写。
 */
async function pickHandoverId(): Promise<number | ''> {
  const handovers = await listRows('handover')
  if (!handovers.length) return ''
  const confirmed = handovers.filter((row) => row.status === '已确认')
  const target = confirmed[confirmed.length - 1] ?? handovers[handovers.length - 1]
  return Number(target.id)
}

async function updateDefect(defectId: number, patch: Record<string, string | number>): Promise<void> {
  const defects = await listRows('defect')
  const index = defects.findIndex((row) => Number(row.id) === defectId)
  if (index < 0) return
  defects[index] = { ...defects[index], ...patch }
  await saveRows('defect', defects)
}

async function writebackHandover(line: string, handoverId: number | ''): Promise<void> {
  if (!handoverId) return
  const handovers = await listRows('handover')
  const index = handovers.findIndex((row) => Number(row.id) === handoverId)
  if (index < 0) return
  const current = String(handovers[index]['未完成项'] ?? '')
  handovers[index] = {
    ...handovers[index],
    ['未完成项']: current.includes(line) ? current : appendLine(current, line),
  }
  await saveRows('handover', handovers)
}

async function findTicket(ticketId: number): Promise<{ ticket?: EntryRow; rows: EntryRow[]; index: number }> {
  const rows = await listRows('reinspection')
  const index = rows.findIndex((row) => Number(row.id) === ticketId)
  return { ticket: rows[index], rows, index }
}

/** 所有写动作共用的轮次守卫：旧轮凭据、旧轮签字都碰不到新轮单据。 */
function guardTicket(ticket: EntryRow | undefined, rows: EntryRow[], allowedStatuses: string[], action: string): ActionResult | null {
  if (!ticket) return { ok: false, message: '没有找到对应的缺陷复检单' }
  if (isTicketClosed(ticket)) return { ok: false, message: `复检单已按第${ticketRound(ticket)}轮签字结案归档，状态不再变更` }
  if (!isTicketCurrentRound(ticket, rows)) return { ok: false, message: `这是第${ticketRound(ticket)}轮的旧单，${action}只能在缺陷当前轮（第${currentRound(rows, Number(ticket['关联缺陷']))}轮）办理` }
  if (!allowedStatuses.includes(String(ticket.status))) {
    return { ok: false, message: `当前状态「${ticket.status}」不能执行${action}` }
  }
  return null
}

// ── 1. 复发照片重开复检单（手机端 / 工作台共用同一套规则） ──

export type ReopenInput = {
  defectId: number
  photoKey: string
  photoName?: string
  photoData?: string
  note?: string
  operator?: string
  timeText?: string
}

export async function reopenDefectFromPhoto(input: ReopenInput): Promise<ReopenResult> {
  const photoKey = input.photoKey.trim()
  if (!photoKey) return { ok: false, message: '缺少复发照片，不能复开复检单' }

  const defects = await listRows('defect')
  const defect = defects.find((row) => Number(row.id) === Number(input.defectId))
  if (!defect) return { ok: false, message: '没有找到对应缺陷记录' }

  const tickets = await listRows('reinspection')
  if (!isDefectReopenable(defect)) {
    return { ok: false, message: `缺陷当前状态「${defect.status}」，只有已结案缺陷才能凭复发照片复开` }
  }

  // 同一张复发照片重复提交：幂等返回既有单，不产生第二张。
  const duplicate = findTicketByPhoto(tickets, Number(defect.id), photoKey)
  if (duplicate) {
    return { ok: false, ticketId: Number(duplicate.id), round: ticketRound(duplicate), message: `该复发照片已复开过复检单 ${duplicate['登记编号']}（第${ticketRound(duplicate)}轮），不重复开单` }
  }
  // 同一缺陷已有未结案单：不同照片也不并行开第二张。
  const open = findOpenTicket(tickets, Number(defect.id))
  if (open) {
    return { ok: false, ticketId: Number(open.id), round: ticketRound(open), message: `缺陷已有第${ticketRound(open)}轮复检单 ${open['登记编号']} 未结案，请先完成本轮复检` }
  }

  const round = currentRound(tickets, Number(defect.id)) + 1
  const timeText = input.timeText ?? new Date().toISOString().slice(0, 10)
  const handoverId = await pickHandoverId()
  const ticketId = nextId(tickets)
  const ticketNo = `REIN-${String(ticketId).padStart(4, '0')}`

  const ticket: EntryRow = {
    id: ticketId,
    status: '待现场确认',
    pending: true,
    abnormal: false,
    ['关联缺陷']: Number(defect.id),
    ['轮次']: round,
    ['复发照片']: photoKey,
    ['复发时间']: timeText,
    ['复检意见']: '',
    ['现场确认人']: '',
    ['现场确认时间']: '',
    ['试验类型']: '压力试验',
    ['引用试验编号']: '',
    ['停机窗口']: '',
    ['停机占用次数']: 0,
    ['关联交接']: handoverId,
    ['复检结论']: '',
    ['迟到凭据']: '',
    ['现场观察']: '',
    ['登记编号']: ticketNo,
    ['负责人']: (input.operator ?? '').trim(),
    ['生效版本']: 'v1.0',
    ['附注']: (input.note ?? '').trim(),
  }
  await saveRows('reinspection', [...tickets, ticket])

  // 复发照片同时进入现场拍照模块，blob 单独存放避免撑坏清单。
  let photoId: number | undefined
  const photos = await listRows('photo')
  photoId = nextId(photos)
  const photoRow: EntryRow = {
    id: photoId,
    status: '已确认',
    pending: false,
    abnormal: true,
    ['拍摄时间']: timeText,
    ['拍摄对象']: `${defect['缺陷部位']}（复发照片）`,
    ['所在区域']: String(defect['附注'] ?? ''),
    ['编号照片']: photoKey,
    ['登记编号']: `PHOT-${String(photoId).padStart(4, '0')}`,
    ['负责人']: (input.operator ?? '').trim(),
    ['生效版本']: 'v1.0',
    ['附注']: `复发照片复开复检单 ${ticketNo}（第${round}轮）`,
  }
  await saveRows('photo', [...photos, photoRow])
  if (input.photoData) putPhotoBlob(photoKey, input.photoData)

  // 复开结果回写接班清单（本轮），并更新缺陷当前轮标记。
  const handoverLine = `复检单 ${ticketNo}（第${round}轮）待现场确认：缺陷 ${defect['登记编号']} 复发，照片 ${photoKey}`
  await writebackHandover(handoverLine, handoverId)
  await updateDefect(Number(defect.id), { ['当前轮次']: round, ['复发标记']: '复发待复检' })

  return { ok: true, ticketId, photoId, round, message: `已为缺陷 ${defect['登记编号']} 复开第${round}轮复检单 ${ticketNo}，并回写接班清单` }
}

// ── 2. 手机端离线收件箱 ──

export function listMobileInbox(): MobileInboxItem[] {
  return readMobileInbox().sort((a, b) => a.createdAt - b.createdAt)
}

export async function ingestMobileInbox(): Promise<{ ingested: number; skipped: number; results: InboxResult[] }> {
  const items = readMobileInbox()
  const pending = items.filter((item) => item.state === '待接收')
  const results: InboxResult[] = []
  let ingested = 0
  let skipped = 0

  for (const item of pending) {
    let result: InboxResult
    if (item.kind === 'reopen' && item.defectId && item.photoKey) {
      const reopen = await reopenDefectFromPhoto({
        defectId: item.defectId,
        photoKey: item.photoKey,
        photoName: item.photoName,
        photoData: item.photoData,
        note: item.note,
        operator: item.operator,
      })
      result = { ok: reopen.ok, ticketId: reopen.ticketId, message: reopen.message }
    } else if (item.kind === 'observation' && item.ticketId) {
      result = await submitFieldObservation(item.ticketId, item.note, item.operator, { enqueue: false })
    } else {
      result = { ok: false, message: '收件箱条目信息不完整，无法接收' }
    }

    item.state = result.ok ? '已接收' : '已忽略'
    item.resultTicketId = result.ticketId
    item.message = result.message
    results.push(result)
    if (result.ok) ingested += 1
    else skipped += 1
  }
  writeMobileInbox(items)
  return { ingested, skipped, results }
}

export function ignoreMobileInboxItem(id: string): ActionResult {
  const items = readMobileInbox()
  const item = items.find((entry) => entry.id === id)
  if (!item) return { ok: false, message: '收件箱条目不存在' }
  item.state = '已忽略'
  writeMobileInbox(items)
  return { ok: true, message: '已忽略该手机端条目' }
}

// ── 3. 复检意见草稿：切后台再回来仍在自己的轮次 ──

export async function saveReinspectionOpinion(ticketId: number, opinion: string): Promise<ActionResult> {
  const { ticket, rows, index } = await findTicket(ticketId)
  const blocked = guardTicket(ticket, rows, ['待现场确认', '待结案'], '保存复检意见')
  if (blocked) return blocked
  rows[index] = { ...ticket!, ['复检意见']: opinion }
  await saveRows('reinspection', rows)
  return { ok: true, message: '复检意见已暂存，可切后台后回到本轮继续编辑' }
}

// ── 4. 现场确认（本轮签字）：决定停机占用与引用证据 ──

export type ConfirmInput = {
  inspector: string
  citedTestNo?: string
  downtimeWindow?: string
}

export async function confirmOnSite(ticketId: number, input: ConfirmInput): Promise<ActionResult> {
  const inspector = input.inspector.trim()
  if (!inspector) return { ok: false, message: '现场确认必须由本轮复检员签字' }

  const { ticket, rows, index } = await findTicket(ticketId)
  const blocked = guardTicket(ticket, rows, ['待现场确认'], '现场确认')
  if (blocked) return blocked

  const assessment = assessEvidence(ticket!, rows)
  let citedTestNo = (input.citedTestNo ?? '').trim()
  if (citedTestNo) {
    const test = assessment.priorTests.find((item) => item.testNo === citedTestNo)
    if (!test) return { ok: false, message: `试验编号 ${citedTestNo} 不属于本缺陷的旧轮凭据，不能引用` }
    if (!test.reusable) return { ok: false, message: `凭据「${citedTestNo}」不足以判清原漏点：${test.reason}` }
  }

  const downtimeCharge = citedTestNo ? 0 : 1
  const downtimeWindow = (input.downtimeWindow ?? '').trim() || (downtimeCharge ? '本轮停机窗口（待排程）' : String(ticket!['停机窗口'] ?? ''))

  rows[index] = {
    ...ticket!,
    status: '待结案',
    pending: true,
    ['现场确认人']: inspector,
    ['现场确认时间']: nowText(),
    ['引用试验编号']: citedTestNo,
    ['停机窗口']: downtimeWindow,
    ['停机占用次数']: downtimeCharge,
  }
  await saveRows('reinspection', rows)
  await enqueueOffline({ action: 'action', moduleKey: 'reinspection', payload: { rowId: ticketId, action: '现场确认' } })
  return {
    ok: true,
    message: citedTestNo
      ? `本轮签字完成；引用旧轮试验 ${citedTestNo}，实际停机只在原试验轮记账一次，本轮不再占停机`
      : '本轮签字完成；已记账一次停机试验，待复检结案',
  }
}

// ── 5. 上一班迟到的回执：只进迟到凭据，不能关闭新单 ──

export type LateEvidenceInput = {
  testNo: string
  testType: string
  sourceRound?: number
  sufficient: boolean
  summary: string
}

export async function attachLateEvidence(ticketId: number, input: LateEvidenceInput): Promise<ActionResult> {
  if (!input.testNo.trim()) return { ok: false, message: '缺少试验编号，无法登记迟到凭据' }
  const { ticket, rows, index } = await findTicket(ticketId)
  const blocked = guardTicket(ticket, rows, ['待现场确认', '待结案'], '登记迟到凭据')
  if (blocked) return blocked

  const line = formatLateEvidence({
    sourceRound: input.sourceRound ?? ticketRound(ticket!) - 1,
    testNo: input.testNo.trim(),
    testType: input.testType.trim(),
    sufficient: input.sufficient,
    summary: input.summary.trim(),
  })
  rows[index] = { ...ticket!, ['迟到凭据']: appendLine(ticket!['迟到凭据'], line) }
  await saveRows('reinspection', rows)
  return { ok: true, message: '迟到回执已登记为凭据；状态与签字保持不变，仍需本轮到场确认' }
}

// ── 6. 已派出复检员的独立现场观察：老报告再晚到也有地方交回 ──

export async function submitFieldObservation(
  ticketId: number,
  observation: string,
  observer: string,
  options: { enqueue?: boolean } = {},
): Promise<ActionResult> {
  const text = observation.trim()
  if (!text) return { ok: false, message: '现场观察内容不能为空' }
  const { ticket, rows, index } = await findTicket(ticketId)
  if (!ticket) return { ok: false, message: '没有找到对应的缺陷复检单' }
  if (isTicketClosed(ticket)) return { ok: false, message: '复检单已结案，现场观察请在结案前交回' }
  if (!isTicketCurrentRound(ticket, rows)) return { ok: false, message: '旧轮复检单已归档，现场观察只能交回当前轮复检单' }

  const stamp = `${nowText()} ${observer.trim() || '本轮复检员'}：${text}`
  rows[index] = { ...ticket!, ['现场观察']: appendLine(ticket!['现场观察'], stamp) }
  await saveRows('reinspection', rows)
  if (options.enqueue !== false) {
    await enqueueOffline({ action: 'update', moduleKey: 'reinspection', payload: { rowId: ticketId, field: '现场观察' } })
  }
  return { ok: true, message: '现场观察已交回本轮复检单，不受迟到老报告影响' }
}

// ── 7. 复检结案：上一轮签字不能替第二轮结案 ──

export async function closeReinspection(ticketId: number, conclusion: string): Promise<ActionResult> {
  const { ticket, rows, index } = await findTicket(ticketId)
  const blocked = guardTicket(ticket, rows, ['待结案'], '复检结案')
  if (blocked) return blocked
  if (!String(ticket!['现场确认人']).trim()) {
    return { ok: false, message: '本轮尚无现场确认签字，上一轮签字不能代替本轮结案' }
  }

  const defectId = Number(ticket!['关联缺陷'])
  const round = ticketRound(ticket!)
  rows[index] = {
    ...ticket!,
    status: ACTION_RULES['复检结案'],
    pending: false,
    ['复检结论']: conclusion.trim() || '复检合格结案',
  }
  await saveRows('reinspection', rows)

  // 没有下一张未结案单时，缺陷复发标记清零；历史轮次全部保留。
  await updateDefect(defectId, {
    ['复发标记']: findOpenTicket(rows, defectId) ? '复发待复检' : '复检已结案',
  })

  const handoverId = ticket!['关联交接']
  await writebackHandover(
    `复检单 ${ticket!['登记编号']}（第${round}轮）已复检结案：${rows[index]['复检结论']}`,
    handoverId === '' ? '' : Number(handoverId),
  )
  await enqueueOffline({ action: 'action', moduleKey: 'reinspection', payload: { rowId: ticketId, action: '复检结案' } })
  return { ok: true, message: `第${round}轮复检单 ${ticket!['登记编号']} 已结案；原轮签字仍保留在各轮供核对` }
}

// ── 8. 查询：生命周期 / 证据评估 / 停机台账 ──

export async function getDefectLifecycleView(defectId: number) {
  const [defects, tickets] = await Promise.all([listRows('defect'), listRows('reinspection')])
  return getDefectLifecycle(defects.find((row) => Number(row.id) === defectId), tickets)
}

export function getTicketEvidence(ticket: EntryRow, rows: EntryRow[]) {
  return assessEvidence(ticket, rows)
}

export async function getDowntimeLedgerView() {
  return downtimeLedger(await listRows('reinspection'))
}

export async function listReinspectionTickets(filters: Record<string, string> = {}): Promise<EntryRow[]> {
  const rows = await listRows('reinspection')
  const pairs = Object.entries(filters).filter(([, value]) => value.trim() !== '')
  return rows.filter((row) => pairs.every(([field, value]) => String(row[field] ?? '').includes(value.trim())))
}

export { ticketsOf, ticketRound }
