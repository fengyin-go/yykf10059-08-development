<template>
  <section class="page" data-module="reinspection">
    <header class="page-head">
      <div>
        <h2>缺陷复检</h2>
        <p class="page-desc">已结案缺陷凭复发照片重开复检单；签字、凭据与停机按轮次隔离，旧轮签字留在原轮，不能替新轮结案。</p>
      </div>
      <div class="page-actions">
        <button class="btn primary" data-testid="open-reopen" type="button" @click="openReopen">复发照片复开</button>
        <button class="btn" data-testid="ingest-inbox" type="button" @click="ingest">
          接收手机端申请<span v-if="pendingInbox">（{{ pendingInbox }}）</span>
        </button>
      </div>
    </header>

    <div class="stat-row">
      <article class="stat-card"><span class="stat-label">复检单总数</span><strong class="stat-value">{{ tickets.length }}</strong></article>
      <article class="stat-card"><span class="stat-label">待现场确认</span><strong class="stat-value">{{ countByStatus('待现场确认') }}</strong></article>
      <article class="stat-card"><span class="stat-label">待结案</span><strong class="stat-value">{{ countByStatus('待结案') }}</strong></article>
      <article class="stat-card"><span class="stat-label">复检结案</span><strong class="stat-value">{{ countByStatus('复检结案') }}</strong></article>
    </div>

    <div v-if="inbox.length" class="inbox-panel">
      <h3>手机端离线申请</h3>
      <article v-for="item in inbox" :key="item.id" class="inbox-item" :data-state="item.state">
        <div>
          <strong>{{ item.kind === 'reopen' ? '复发复开申请' : '现场观察交回' }}</strong>
          <small> · {{ formatTime(item.createdAt) }} · {{ item.operator || '未署名' }} · {{ item.state }}<template v-if="item.message"> · {{ item.message }}</template></small>
          <p>{{ item.note }}</p>
        </div>
        <button v-if="item.state === '待接收'" class="btn small" type="button" @click="ignoreItem(item.id)">忽略</button>
      </article>
    </div>

    <form class="filter-bar" @submit.prevent="reload">
      <label class="filter-item"><span>关联缺陷/登记编号</span><input v-model="filters.keyword" data-testid="filter-keyword" placeholder="按缺陷编号或复检单检索" /></label>
      <label class="filter-item"><span>轮次</span><input v-model="filters['轮次']" data-testid="filter-round" placeholder="按轮次检索" /></label>
      <button class="btn" data-testid="query" type="submit">查询</button>
      <button class="btn ghost" type="button" @click="resetFilters">重置条件</button>
    </form>

    <div class="table-scroll"><table class="data-table">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column">{{ column }}</th>
          <th>当前状态</th>
          <th>可执行动作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ticket in filtered" :key="String(ticket.id)" :data-testid="`row-${ticket.id}`" :data-status="String(ticket.status)">
          <td v-for="column in columns" :key="column">
            <template v-if="column === '复检意见' && canOperate(ticket)">
              <textarea
                class="opinion-input"
                :value="String(ticket['复检意见'] ?? '')"
                rows="2"
                :data-testid="`opinion-${ticket.id}`"
                @change="onOpinionChange(ticket, ($event.target as HTMLTextAreaElement).value)"
              ></textarea>
            </template>
            <template v-else>{{ ticket[column] || '—' }}</template>
          </td>
          <td>{{ ticket.status }}</td>
          <td class="row-actions">
            <RouterLink class="link" :to="`/defect/detail/${ticket['关联缺陷']}?round=${ticket['轮次']}`">缺陷详情</RouterLink>
            <template v-if="canOperate(ticket)">
              <button v-if="ticket.status === '待现场确认'" class="link" type="button" :data-testid="`confirm-${ticket.id}`" @click="openConfirm(ticket)">现场确认</button>
              <button v-if="ticket.status === '待现场确认' || ticket.status === '待结案'" class="link" type="button" @click="openEvidence(ticket)">登记迟到凭据</button>
              <button v-if="!isClosed(ticket)" class="link" type="button" @click="openObservation(ticket)">交回现场观察</button>
              <button v-if="ticket.status === '待结案'" class="link" type="button" @click="openClose(ticket)">复检结案</button>
            </template>
            <em v-else class="archived-hint">旧轮/已结案：只读归档</em>
          </td>
        </tr>
        <tr v-if="!filtered.length">
          <td :colspan="columns.length + 2" class="empty-state">暂无复检单，可从手机端或上方「复发照片复开」入口开单</td>
        </tr>
      </tbody>
    </table></div>

    <!-- 复开表单 -->
    <div v-if="reopenVisible" class="modal-backdrop" data-testid="reopen-modal">
      <form class="modal" @submit.prevent="submitReopen">
        <h3>复发照片复开复检单</h3>
        <label class="create-field"><span>选择已结案缺陷 *</span>
          <select v-model="reopenForm.defectId" required data-testid="reopen-defect">
            <option value="" disabled>请选择缺陷</option>
            <option v-for="defect in reopenableDefects" :key="defect.id" :value="defect.id">
              {{ defect['登记编号'] }} · {{ defect['缺陷部位'] }}（第{{ lifecycleRound(defect) }}轮）
            </option>
          </select>
        </label>
        <label class="create-field"><span>复发照片 *</span><input type="file" accept="image/*" capture="environment" data-testid="reopen-photo" @change="onPhotoPick" /></label>
        <label class="create-field"><span>照片指纹（同图重复提交只开一张单）</span><input v-model="reopenForm.photoKey" readonly data-testid="reopen-photo-key" /></label>
        <label class="create-field"><span>复发说明</span><textarea v-model="reopenForm.note" data-testid="reopen-note" rows="3"></textarea></label>
        <label class="create-field"><span>复检员</span><input v-model="reopenForm.operator" data-testid="reopen-operator" /></label>
        <div class="page-actions">
          <button class="btn" type="button" @click="reopenVisible = false">取消</button>
          <button class="btn primary" data-testid="submit-reopen" type="submit" :disabled="submitting">确认复开</button>
        </div>
      </form>
    </div>

    <!-- 现场确认 -->
    <div v-if="confirmVisible" class="modal-backdrop" data-testid="confirm-modal">
      <form class="modal" @submit.prevent="submitConfirm">
        <h3>现场确认（第{{ activeTicket?.['轮次'] }}轮签字）</h3>
        <p class="hint">上一轮签字不能代替本轮。请本轮复检员签字，并选择是否引用旧轮压力试验（引用则本轮不再占停机）。</p>
        <div v-if="evidence" class="evidence-box">
          <p v-for="test in evidence.priorTests" :key="test.testNo" :class="test.reusable ? 'ok' : 'warn'">
            第{{ test.round }}轮 {{ test.testType }} {{ test.testNo }}（{{ test.source }}）：{{ test.reason }}
          </p>
          <p class="must-attend">本轮必须到场：{{ evidence.mustAttend.join('；') }}</p>
          <p :class="evidence.downtimeNeeded ? 'warn' : 'ok'">停机判定：{{ evidence.downtimeNeeded ? '需要安排一次停机试验' : '引用充分凭据，免第二次停机' }}</p>
        </div>
        <label class="create-field"><span>本轮复检员签字 *</span><input v-model="confirmForm.inspector" required data-testid="confirm-inspector" /></label>
        <label class="create-field"><span>引用旧轮试验编号（可空）</span>
          <select v-model="confirmForm.citedTestNo" data-testid="confirm-cite">
            <option value="">不引用，本轮自行做压力试验</option>
            <option v-for="test in evidence?.priorTests ?? []" :key="test.testNo" :value="test.testNo" :disabled="!test.reusable">
              {{ test.testNo }}（{{ test.reusable ? '可引用' : '不可引用' }}）
            </option>
          </select>
        </label>
        <label class="create-field"><span>停机窗口</span><input v-model="confirmForm.downtimeWindow" data-testid="confirm-window" placeholder="如：2026-12-08 夜班停机窗口" /></label>
        <div class="page-actions">
          <button class="btn" type="button" @click="confirmVisible = false">取消</button>
          <button class="btn primary" data-testid="submit-confirm" type="submit" :disabled="submitting">完成现场确认</button>
        </div>
      </form>
    </div>

    <!-- 迟到凭据 -->
    <div v-if="evidenceVisible" class="modal-backdrop" data-testid="evidence-modal">
      <form class="modal" @submit.prevent="submitEvidence">
        <h3>登记迟到凭据（不关闭新单）</h3>
        <p class="hint">上一班迟到的压力试验只登记为凭据，状态与签字不变。</p>
        <label class="create-field"><span>试验编号 *</span><input v-model="evidenceForm.testNo" required data-testid="late-no" /></label>
        <label class="create-field"><span>试验类型</span><input v-model="evidenceForm.testType" data-testid="late-type" placeholder="压力试验" /></label>
        <label class="create-field"><span>来源轮次</span><input v-model.number="evidenceForm.sourceRound" data-testid="late-round" type="number" /></label>
        <label class="create-field"><span>是否足以判清原漏点</span>
          <select v-model="evidenceForm.sufficient" data-testid="late-sufficient"><option :value="true">充分</option><option :value="false">不足</option></select>
        </label>
        <label class="create-field"><span>摘要</span><textarea v-model="evidenceForm.summary" data-testid="late-summary" rows="2"></textarea></label>
        <div class="page-actions">
          <button class="btn" type="button" @click="evidenceVisible = false">取消</button>
          <button class="btn primary" data-testid="submit-late" type="submit" :disabled="submitting">登记凭据</button>
        </div>
      </form>
    </div>

    <!-- 现场观察 -->
    <div v-if="observationVisible" class="modal-backdrop" data-testid="observation-modal">
      <form class="modal" @submit.prevent="submitObservation">
        <h3>交回现场观察</h3>
        <label class="create-field"><span>观察内容 *</span><textarea v-model="observationForm.text" required rows="4" data-testid="observation-text"></textarea></label>
        <label class="create-field"><span>复检员</span><input v-model="observationForm.observer" data-testid="observation-observer" /></label>
        <div class="page-actions">
          <button class="btn" type="button" @click="observationVisible = false">取消</button>
          <button class="btn primary" data-testid="submit-observation" type="submit" :disabled="submitting">交回</button>
        </div>
      </form>
    </div>

    <!-- 结案 -->
    <div v-if="closeVisible" class="modal-backdrop" data-testid="close-modal">
      <form class="modal" @submit.prevent="submitClose">
        <h3>复检结案（第{{ activeTicket?.['轮次'] }}轮）</h3>
        <p class="hint">只有本轮「现场确认」签字齐全后才能结案；历史轮次签字保持原样。</p>
        <label class="create-field"><span>复检结论 *</span><textarea v-model="closeForm.conclusion" required rows="3" data-testid="close-conclusion"></textarea></label>
        <div class="page-actions">
          <button class="btn" type="button" @click="closeVisible = false">取消</button>
          <button class="btn primary" data-testid="submit-close" type="submit" :disabled="submitting">确认结案</button>
        </div>
      </form>
    </div>

    <section v-if="ledger.length" class="ledger-panel">
      <h3>停机台账（同一试验多轮引用只占一次停机）</h3>
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>试验编号</th><th>试验类型</th><th>物理试验轮次</th><th>停机窗口</th><th>被引用轮次</th><th>实际停机次数</th></tr></thead>
        <tbody>
          <tr v-for="row in ledger" :key="row.testNo">
            <td>{{ row.testNo }}</td><td>{{ row.testType }}</td><td>第{{ row.physicalRound }}轮（单#{{ row.physicalTicketId }}）</td>
            <td>{{ row.downtimeWindow || '—' }}</td>
            <td><span v-for="cite in row.citedBy" :key="cite.ticketId">第{{ cite.round }}轮（单#{{ cite.ticketId }}） </span><span v-if="!row.citedBy.length">—</span></td>
            <td>{{ row.actualDowntime }}</td>
          </tr>
        </tbody>
      </table></div>
    </section>

    <footer class="page-foot">
      <span>共 {{ tickets.length }} 张复检单</span>
      <span v-if="errorMessage" class="error-text">{{ errorMessage }}</span>
      <span v-else-if="okMessage" class="ok-text">{{ okMessage }}</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { EntryRow, MobileInboxItem } from '@/data/types'
import { listRows } from '@/data/local-store'
import {
  attachLateEvidence,
  closeReinspection,
  confirmOnSite,
  getDowntimeLedgerView,
  getTicketEvidence,
  ignoreMobileInboxItem,
  ingestMobileInbox,
  listMobileInbox,
  listReinspectionTickets,
  reopenDefectFromPhoto,
  saveReinspectionOpinion,
  submitFieldObservation,
} from '@/api/reinspection-service'
import { isTicketClosed, isTicketCurrentRound, ticketRound, type DowntimeLedgerRow, type EvidenceAssessment } from '@/domain/reinspection'

const columns = ['登记编号', '关联缺陷', '轮次', '复发照片', '复检意见', '现场确认人', '试验类型', '引用试验编号', '停机占用次数', '关联交接']
const tickets = ref<EntryRow[]>([])
const defects = ref<EntryRow[]>([])
const inbox = ref<MobileInboxItem[]>([])
const ledger = ref<DowntimeLedgerRow[]>([])
const filters = ref<Record<string, string>>({ keyword: '', '轮次': '' })
const errorMessage = ref('')
const okMessage = ref('')
const submitting = ref(false)

const reopenVisible = ref(false)
const confirmVisible = ref(false)
const evidenceVisible = ref(false)
const observationVisible = ref(false)
const closeVisible = ref(false)
const activeTicket = ref<EntryRow | null>(null)
const evidence = ref<EvidenceAssessment | null>(null)

const reopenForm = ref({ defectId: '', photoKey: '', photoData: '', note: '', operator: '' })
const confirmForm = ref({ inspector: '', citedTestNo: '', downtimeWindow: '' })
const evidenceForm = ref({ testNo: '', testType: '压力试验', sourceRound: 0, sufficient: true, summary: '' })
const observationForm = ref({ text: '', observer: '' })
const closeForm = ref({ conclusion: '' })

const filtered = computed(() => {
  const keyword = filters.value.keyword.trim()
  return tickets.value.filter((ticket) => {
    if (filters.value['轮次'] && String(ticket['轮次']) !== filters.value['轮次']) return false
    if (!keyword) return true
    const defect = defects.value.find((item) => Number(item.id) === Number(ticket['关联缺陷']))
    const haystack = [ticket['登记编号'], ticket['复发照片'], defect?.['登记编号'], defect?.['缺陷部位']].join(' ')
    return haystack.includes(keyword)
  })
})

const pendingInbox = computed(() => inbox.value.filter((item) => item.state === '待接收').length)
const reopenableDefects = computed(() => defects.value.filter((defect) => defect.status === '已确认'))

function countByStatus(status: string): number {
  return tickets.value.filter((ticket) => ticket.status === status).length
}
function isClosed(ticket: EntryRow): boolean {
  return isTicketClosed(ticket)
}
function canOperate(ticket: EntryRow): boolean {
  return isTicketCurrentRound(ticket, tickets.value)
}
function lifecycleRound(defect: EntryRow): number {
  const mine = tickets.value.filter((ticket) => Number(ticket['关联缺陷']) === Number(defect.id))
  return mine.length ? ticketRound(mine[mine.length - 1]) : 1
}
function formatTime(ts: number): string {
  return new Date(ts).toLocaleString()
}
function flash(message: string, ok = false): void {
  errorMessage.value = ok ? '' : message
  okMessage.value = ok ? message : ''
}

async function reload(): Promise<void> {
  tickets.value = await listReinspectionTickets()
  defects.value = await listRows('defect')
  inbox.value = listMobileInbox()
  ledger.value = await getDowntimeLedgerView()
}

function resetFilters(): void {
  filters.value = { keyword: '', '轮次': '' }
  void reload()
}

async function ingest(): Promise<void> {
  const result = await ingestMobileInbox()
  await reload()
  flash(`已接收 ${result.ingested} 条，跳过 ${result.skipped} 条`, result.skipped === 0)
}

function ignoreItem(id: string): void {
  const result = ignoreMobileInboxItem(id)
  flash(result.message, result.ok)
  void reload()
}

// ── 复开 ──
function openReopen(): void {
  reopenForm.value = { defectId: '', photoKey: '', photoData: '', note: '', operator: '' }
  reopenVisible.value = true
}

async function onPhotoPick(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const buffer = await file.arrayBuffer()
  const digest = await crypto.subtle.digest('SHA-256', buffer)
  reopenForm.value.photoKey = `PHOT-MOB-${Array.from(new Uint8Array(digest)).slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('')}`
  reopenForm.value.photoData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

async function submitReopen(): Promise<void> {
  if (!reopenForm.value.defectId) return flash('请选择要复开的缺陷')
  if (!reopenForm.value.photoKey) return flash('请先选择复发照片')
  submitting.value = true
  try {
    const result = await reopenDefectFromPhoto({
      defectId: Number(reopenForm.value.defectId),
      photoKey: reopenForm.value.photoKey,
      photoData: reopenForm.value.photoData,
      note: reopenForm.value.note,
      operator: reopenForm.value.operator,
    })
    if (!result.ok) return flash(result.message)
    reopenVisible.value = false
    flash(result.message, true)
    await reload()
  } finally {
    submitting.value = false
  }
}

// ── 现场确认 ──
async function openConfirm(ticket: EntryRow): Promise<void> {
  activeTicket.value = ticket
  evidence.value = getTicketEvidence(ticket, tickets.value)
  confirmForm.value = { inspector: '', citedTestNo: '', downtimeWindow: String(ticket['停机窗口'] ?? '') }
  confirmVisible.value = true
}

async function submitConfirm(): Promise<void> {
  if (!activeTicket.value) return
  submitting.value = true
  try {
    const result = await confirmOnSite(Number(activeTicket.value.id), { ...confirmForm.value })
    if (!result.ok) return flash(result.message)
    confirmVisible.value = false
    flash(result.message, true)
    await reload()
  } finally {
    submitting.value = false
  }
}

// ── 迟到凭据 ──
function openEvidence(ticket: EntryRow): void {
  activeTicket.value = ticket
  evidenceForm.value = { testNo: '', testType: '压力试验', sourceRound: ticketRound(ticket) - 1, sufficient: true, summary: '' }
  evidenceVisible.value = true
}

async function submitEvidence(): Promise<void> {
  if (!activeTicket.value) return
  submitting.value = true
  try {
    const result = await attachLateEvidence(Number(activeTicket.value.id), { ...evidenceForm.value })
    if (!result.ok) return flash(result.message)
    evidenceVisible.value = false
    flash(result.message, true)
    await reload()
  } finally {
    submitting.value = false
  }
}

// ── 现场观察 ──
function openObservation(ticket: EntryRow): void {
  activeTicket.value = ticket
  observationForm.value = { text: '', observer: '' }
  observationVisible.value = true
}

async function submitObservation(): Promise<void> {
  if (!activeTicket.value) return
  submitting.value = true
  try {
    const result = await submitFieldObservation(Number(activeTicket.value.id), observationForm.value.text, observationForm.value.observer)
    if (!result.ok) return flash(result.message)
    observationVisible.value = false
    flash(result.message, true)
    await reload()
  } finally {
    submitting.value = false
  }
}

// ── 结案 ──
function openClose(ticket: EntryRow): void {
  activeTicket.value = ticket
  closeForm.value = { conclusion: String(ticket['复检结论'] ?? '') }
  closeVisible.value = true
}

async function submitClose(): Promise<void> {
  if (!activeTicket.value) return
  submitting.value = true
  try {
    const result = await closeReinspection(Number(activeTicket.value.id), closeForm.value.conclusion)
    if (!result.ok) return flash(result.message)
    closeVisible.value = false
    flash(result.message, true)
    await reload()
  } finally {
    submitting.value = false
  }
}

// 复检意见随输入暂存，切后台/刷新后回到自己的轮次仍可继续。
async function onOpinionChange(ticket: EntryRow, opinion: string): Promise<void> {
  const result = await saveReinspectionOpinion(Number(ticket.id), opinion)
  if (!result.ok) {
    flash(result.message)
    return
  }
  ticket['复检意见'] = opinion
  flash(result.message, true)
}

onMounted(reload)
</script>

<style scoped>
.inbox-panel, .ledger-panel { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin: 14px 0; }
.inbox-item { display: flex; justify-content: space-between; gap: 12px; border-top: 1px solid var(--border); padding: 10px 0; }
.inbox-item[data-state='已忽略'] { opacity: 0.55; }
.inbox-item p { margin: 4px 0 0; font-size: 13px; }
.btn.small { padding: 4px 10px; font-size: 12px; min-height: 32px; }
.archived-hint { color: var(--muted); font-size: 12px; font-style: normal; }
.modal textarea, .modal select { width: 100%; border: 1px solid var(--border); border-radius: 6px; padding: 8px; font: inherit; }
.hint { color: var(--muted); font-size: 13px; }
.evidence-box { background: #f8faf8; border: 1px solid var(--border); border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; }
.evidence-box .ok { color: #166534; }
.evidence-box .warn { color: #9a3412; }
.evidence-box .must-attend { font-weight: 600; }
.ok-text { color: #166534; }
.opinion-input { width: 100%; min-width: 160px; border: 1px solid var(--border); border-radius: 6px; padding: 6px; font: inherit; resize: vertical; }
</style>
