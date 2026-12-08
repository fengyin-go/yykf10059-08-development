import type { EntryRow } from '@/data/types'

// ── 缺陷复检单：同一漏点跨轮次（首次签收 → 复发 → 复检结案）的生命周期载体 ──

export const MODULE = 'reinspection'
export const ENTITY = '缺陷复检单'
export const NAME = '缺陷复检'
export const OPERATION_TERM = '登记复检单'

export const FIELDS = [
  '关联缺陷',
  '轮次',
  '复发照片',
  '复发时间',
  '复检意见',
  '现场确认人',
  '现场确认时间',
  '试验类型',
  '引用试验编号',
  '停机窗口',
  '停机占用次数',
  '关联交接',
  '复检结论',
  '迟到凭据',
  '现场观察',
  '登记编号',
  '负责人',
  '生效版本',
  '附注',
]
export const REQUIRED_FIELDS = ['关联缺陷', '轮次', '复发照片']

// 草稿：手机端复开意向尚未接收；待现场确认：复检单已开、尚待到场；
// 待结案：本轮现场确认签字已完成；复检结案：本轮归档，不再允许任何状态变更。
export const STATUS_ORDER = ['草稿', '待现场确认', '待结案', '复检结案']
export const ACTION_RULES: Record<string, string> = {
  提交复检单: '待现场确认',
  现场确认: '待结案',
  复检结案: '复检结案',
  撤回记录: '草稿',
}

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !String(values[field] ?? '').trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}

// ── 纯规则：轮次与生命周期 ──

export function ticketRound(ticket: EntryRow): number {
  const round = Number(ticket['轮次'])
  return Number.isFinite(round) && round > 0 ? round : 1
}

export function ticketsOf(tickets: EntryRow[], defectId: number): EntryRow[] {
  return tickets
    .filter((ticket) => Number(ticket['关联缺陷']) === defectId)
    .sort((a, b) => ticketRound(a) - ticketRound(b))
}

/** 缺陷当前所在轮次：没有复检单时为第 1 轮（原始签收轮）。 */
export function currentRound(tickets: EntryRow[], defectId: number): number {
  const mine = ticketsOf(tickets, defectId)
  return mine.length ? ticketRound(mine[mine.length - 1]) : 1
}

/** 只有已结案（已确认）的缺陷允许凭复发照片复开；草稿/待确认/已撤回一律不受理。 */
export function isDefectReopenable(defect: EntryRow | undefined): boolean {
  return !!defect && defect.status === '已确认'
}

export function isTicketClosed(ticket: EntryRow): boolean {
  return ticket.status === '复检结案'
}

export function findOpenTicket(tickets: EntryRow[], defectId: number): EntryRow | undefined {
  return ticketsOf(tickets, defectId).find((ticket) => !isTicketClosed(ticket))
}

/**
 * 同一张复发照片（以内容指纹 photoKey 判定）在同一缺陷上只对应一张复检单，
 * 无论提交多少次、复检单是否已结案。
 */
export function findTicketByPhoto(
  tickets: EntryRow[],
  defectId: number,
  photoKey: string,
): EntryRow | undefined {
  const key = photoKey.trim()
  if (!key) return undefined
  return ticketsOf(tickets, defectId).find((ticket) => String(ticket['复发照片'] ?? '') === key)
}

/** 旧轮复检单按实际签字归档后只读；任何写动作只能落在缺陷当前轮的未结案单上。 */
export function isTicketCurrentRound(ticket: EntryRow, tickets: EntryRow[]): boolean {
  const defectId = Number(ticket['关联缺陷'])
  return ticketRound(ticket) === currentRound(tickets, defectId) && !isTicketClosed(ticket)
}

export function appendLine(existing: unknown, line: string): string {
  const text = String(existing ?? '').trim()
  return text ? `${text}\n${line}` : line
}

export function splitLines(value: unknown): string[] {
  return String(value ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}

// ── 迟到凭据：只登记、不签字、不改状态 ──
// 行格式：时间|来源轮次|试验编号|试验类型|sufficient=0|摘要
export type LateEvidence = {
  receivedAt: string
  sourceRound: number
  testNo: string
  testType: string
  sufficient: boolean
  summary: string
}

export function formatLateEvidence(input: Omit<LateEvidence, 'receivedAt'>): string {
  return [
    new Date().toISOString(),
    input.sourceRound,
    input.testNo,
    input.testType,
    input.sufficient ? 'sufficient=1' : 'sufficient=0',
    input.summary,
  ].join('|')
}

export function parseLateEvidence(value: unknown): LateEvidence[] {
  return splitLines(value).flatMap((line) => {
    const [receivedAt, round, testNo, testType, flag, ...rest] = line.split('|')
    if (!testNo) return []
    return [{
      receivedAt,
      sourceRound: Number(round) || 0,
      testNo,
      testType: testType ?? '',
      sufficient: flag === 'sufficient=1',
      summary: rest.join('|'),
    }]
  })
}

export type PriorTest = {
  testNo: string
  testType: string
  round: number
  source: '旧轮实地试验' | '迟到凭据'
  reusable: boolean
  reason: string
}

export type EvidenceAssessment = {
  priorTests: PriorTest[]
  /** 即使引用旧轮证据，本轮仍必须到场完成的工作。 */
  mustAttend: string[]
  /** 本轮是否还需要再占一次停机窗口做试验。 */
  downtimeNeeded: boolean
  /** 本轮复检单将记账的停机占用次数。 */
  downtimeCharge: number
}

/**
 * 上一轮的实测能否作本轮证据：
 * - 旧轮实地压力试验且足以判清同一漏点 → 可引用，免第二次停机；
 * - 迟到凭据中的压力试验，只有标记 sufficient 才可引用；
 * - 无论是否引用，本轮现场目视复核与本轮复检员签字都不能省。
 */
export function assessEvidence(ticket: EntryRow, tickets: EntryRow[]): EvidenceAssessment {
  const defectId = Number(ticket['关联缺陷'])
  const thisRound = ticketRound(ticket)
  const priorTests: PriorTest[] = []

  for (const older of ticketsOf(tickets, defectId).filter((t) => ticketRound(t) < thisRound)) {
    const testNo = String(older['引用试验编号'] ?? '').trim()
    if (!testNo) continue
    const testType = String(older['试验类型'] ?? '').trim()
    const reusable = testType.includes('压力')
    priorTests.push({
      testNo,
      testType,
      round: ticketRound(older),
      source: '旧轮实地试验',
      reusable,
      reason: reusable
        ? '旧轮压力试验可判清同一漏点，允许本轮引用，不再重复停机'
        : '非压力试验，不足以单独判清漏点',
    })
  }

  for (const evidence of parseLateEvidence(ticket['迟到凭据'])) {
    const reusable = evidence.testType.includes('压力') && evidence.sufficient
    priorTests.push({
      testNo: evidence.testNo,
      testType: evidence.testType,
      round: evidence.sourceRound,
      source: '迟到凭据',
      reusable,
      reason: !evidence.testType.includes('压力')
        ? '非压力试验，不能作为漏点判清依据'
        : evidence.sufficient
          ? '迟到压力试验凭据充分，可引用免重复停机'
          : '凭据自述不足以判清原漏点，不能替代本轮试验',
    })
  }

  const cited = String(ticket['引用试验编号'] ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
  const hasReusableCited = cited.some((testNo) =>
    priorTests.some((test) => test.testNo === testNo && test.reusable),
  )

  const mustAttend = ['现场目视复核同一漏点状态', '本轮复检员现场签字确认']
  if (!hasReusableCited) mustAttend.unshift('本轮停机窗口内完成压力试验')

  return {
    priorTests,
    mustAttend,
    downtimeNeeded: !hasReusableCited,
    downtimeCharge: hasReusableCited ? 0 : 1,
  }
}

// ── 停机台账：同一次实地试验被多轮引用，实际只占一次停机 ──

export type DowntimeLedgerRow = {
  testNo: string
  testType: string
  physicalTicketId: number
  physicalRound: number
  downtimeWindow: string
  citedBy: { ticketId: number; round: number }[]
  /** 全厂因该试验实际发生的停机次数：物理试验只记账一次。 */
  actualDowntime: number
}

export function downtimeLedger(tickets: EntryRow[]): DowntimeLedgerRow[] {
  const rows: DowntimeLedgerRow[] = []
  for (const ticket of tickets) {
    const testNo = String(ticket['引用试验编号'] ?? '').trim()
    if (!testNo || Number(ticket['停机占用次数'] ?? 0) <= 0) continue
    rows.push({
      testNo,
      testType: String(ticket['试验类型'] ?? ''),
      physicalTicketId: Number(ticket.id),
      physicalRound: ticketRound(ticket),
      downtimeWindow: String(ticket['停机窗口'] ?? ''),
      citedBy: [],
      actualDowntime: 1,
    })
  }
  for (const ticket of tickets) {
    for (const testNo of String(ticket['引用试验编号'] ?? '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean)) {
      const owner = rows.find((row) => row.testNo === testNo)
      if (owner && owner.physicalTicketId !== Number(ticket.id)) {
        owner.citedBy.push({ ticketId: Number(ticket.id), round: ticketRound(ticket) })
      }
    }
  }
  return rows
}

// ── 缺陷生命周期视图 ──

export type DefectLifecycle = {
  defectId: number
  currentRound: number
  reopenable: boolean
  openTicket?: EntryRow
  rounds: { round: number; kind: '原始签收' | '复发复检'; ticket?: EntryRow }[]
}

export function getDefectLifecycle(
  defect: EntryRow | undefined,
  tickets: EntryRow[],
): DefectLifecycle | null {
  if (!defect) return null
  const defectId = Number(defect.id)
  const mine = ticketsOf(tickets, defectId)
  const rounds: DefectLifecycle['rounds'] = [{ round: 1, kind: '原始签收' }]
  for (const ticket of mine) {
    rounds.push({ round: ticketRound(ticket), kind: '复发复检', ticket })
  }
  return {
    defectId,
    currentRound: currentRound(tickets, defectId),
    reopenable: isDefectReopenable(defect) && !findOpenTicket(tickets, defectId),
    openTicket: findOpenTicket(tickets, defectId),
    rounds,
  }
}
