<template>
  <section class="page defect-detail" v-if="defect">
    <header class="page-head">
      <div>
        <h2>缺陷详情 · {{ defect['登记编号'] }}</h2>
        <p class="page-desc">{{ defect['缺陷部位'] }} · 严重等级：{{ defect['严重等级'] }} · 当前第 {{ lifecycle?.currentRound ?? 1 }} 轮</p>
      </div>
      <div class="page-actions">
        <RouterLink class="btn" to="/defect">返回缺陷登记</RouterLink>
        <RouterLink class="btn primary" to="/reinspection">前往缺陷复检</RouterLink>
      </div>
    </header>

    <article class="defect-card">
      <dl class="defect-grid">
        <div><dt>发现时间</dt><dd>{{ defect['发现时间'] }}</dd></div>
        <div><dt>当前状态</dt><dd>{{ defect.status }}</dd></div>
        <div><dt>复发标记</dt><dd>{{ defect['复发标记'] || '无复发' }}</dd></div>
        <div><dt>当前轮次</dt><dd>第 {{ defect['当前轮次'] ?? 1 }} 轮</dd></div>
        <div><dt>负责人</dt><dd>{{ defect['负责人'] }}</dd></div>
        <div><dt>附注</dt><dd>{{ defect['附注'] || '—' }}</dd></div>
      </dl>
    </article>

    <nav class="round-tabs" data-testid="round-tabs">
      <button
        v-for="item in lifecycle?.rounds ?? []"
        :key="item.round"
        class="round-tab"
        :class="{ active: item.round === selectedRound, closed: item.ticket?.status === '复检结案' }"
        type="button"
        :data-testid="`round-tab-${item.round}`"
        @click="selectRound(item.round)"
      >
        第{{ item.round }}轮 · {{ item.kind }}<template v-if="item.ticket">（{{ item.ticket.status }}）</template>
      </button>
    </nav>

    <!-- 第 1 轮：原始签收，签字永久保留 -->
    <article v-if="selectedRound === 1" class="round-panel" data-testid="round-panel-1">
      <h3>第 1 轮 · 原始签收（只读归档）</h3>
      <p>缺陷状态按当时实际签字归档为「{{ defect.status }}」，后续复发不改写本轮流痕。</p>
      <dl class="defect-grid">
        <div><dt>签收状态</dt><dd>{{ defect.status }}</dd></div>
        <div><dt>原始照片</dt><dd>{{ defect['编号照片'] || '—' }}</dd></div>
      </dl>
    </article>

    <!-- 复发轮：复检单全貌 -->
    <article v-else-if="selectedTicket" class="round-panel" :data-testid="`round-panel-${selectedRound}`">
      <div class="round-head">
        <h3>第 {{ selectedRound }} 轮 · 复发复检（{{ selectedTicket.status }}）</h3>
        <span v-if="isReadonly" class="badge badge-archived">旧轮已归档：只读</span>
        <span v-else class="badge badge-active">当前轮：可办理</span>
      </div>

      <dl class="defect-grid">
        <div><dt>复检单号</dt><dd>{{ selectedTicket['登记编号'] }}</dd></div>
        <div><dt>复发照片</dt><dd>{{ selectedTicket['复发照片'] }}</dd></div>
        <div><dt>复发时间</dt><dd>{{ selectedTicket['复发时间'] }}</dd></div>
        <div><dt>关联接班清单</dt><dd>交接单 #{{ selectedTicket['关联交接'] || '—' }}</dd></div>
        <div><dt>现场确认人</dt><dd>{{ selectedTicket['现场确认人'] || '尚未到场签字' }}</dd></div>
        <div><dt>现场确认时间</dt><dd>{{ selectedTicket['现场确认时间'] || '—' }}</dd></div>
        <div><dt>试验类型</dt><dd>{{ selectedTicket['试验类型'] || '—' }}</dd></div>
        <div><dt>引用试验编号</dt><dd>{{ selectedTicket['引用试验编号'] || '本轮自行试验' }}</dd></div>
        <div><dt>停机窗口</dt><dd>{{ selectedTicket['停机窗口'] || '—' }}</dd></div>
        <div><dt>本轮停机占用</dt><dd>{{ selectedTicket['停机占用次数'] }} 次</dd></div>
      </dl>

      <section v-if="selectedTicket['复检意见']" class="sub-panel">
        <h4>复检意见</h4><p>{{ selectedTicket['复检意见'] }}</p>
      </section>
      <section v-if="selectedTicket['现场观察']" class="sub-panel">
        <h4>现场观察（独立交回）</h4>
        <p v-for="(line, index) in String(selectedTicket['现场观察']).split('\n')" :key="index">{{ line }}</p>
      </section>
      <section v-if="lateEvidence.length" class="sub-panel">
        <h4>迟到凭据（只登记，不代替本轮签字）</h4>
        <p v-for="(item, index) in lateEvidence" :key="index" :class="item.sufficient ? 'ok' : 'warn'">
          第{{ item.sourceRound }}轮 {{ item.testType }} {{ item.testNo }} · {{ item.sufficient ? '可判清漏点' : '不足以判清' }} · {{ item.summary }}
        </p>
      </section>
      <section v-if="assessment" class="sub-panel evidence-panel">
        <h4>本轮证据评估与停机判定</h4>
        <p>必须到场：{{ assessment.mustAttend.join('；') }}</p>
        <p :class="assessment.downtimeNeeded ? 'warn' : 'ok'">
          停机结论：{{ assessment.downtimeNeeded ? '需要使用本轮唯一停机窗口做试验' : '可引用旧轮充分凭据，本轮免第二次停机' }}
        </p>
      </section>
      <section v-if="selectedTicket['复检结论']" class="sub-panel">
        <h4>结案结论</h4><p>{{ selectedTicket['复检结论'] }}</p>
      </section>

      <div v-if="!isReadonly" class="page-actions round-actions">
        <RouterLink class="btn primary" to="/reinspection">回到复检工作台办理本轮</RouterLink>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { EntryRow } from '@/data/types'
import { listRows } from '@/data/local-store'
import {
  assessEvidence,
  getDefectLifecycle,
  isTicketClosed,
  parseLateEvidence,
  ticketRound,
  ticketsOf,
  type DefectLifecycle,
  type EvidenceAssessment,
  type LateEvidence,
} from '@/domain/reinspection'

const route = useRoute()
const defectId = Number(route.params.defectId)
const defect = ref<EntryRow | undefined>()
const tickets = ref<EntryRow[]>([])
const lifecycle = ref<DefectLifecycle | null>(null)
const selectedRound = ref(Number(route.query.round) || 1)

const selectedTicket = computed(() =>
  ticketsOf(tickets.value, defectId).find((ticket) => ticketRound(ticket) === selectedRound.value),
)
const isReadonly = computed(() => (selectedTicket.value ? isTicketClosed(selectedTicket.value) || ticketRound(selectedTicket.value) !== lifecycle.value?.currentRound : selectedRound.value !== 1))
const lateEvidence = computed<LateEvidence[]>(() => (selectedTicket.value ? parseLateEvidence(selectedTicket.value['迟到凭据']) : []))
const assessment = computed<EvidenceAssessment | null>(() => (selectedTicket.value ? assessEvidence(selectedTicket.value, tickets.value) : null))

function selectRound(round: number): void {
  selectedRound.value = round
}

watch(selectedRound, (round) => {
  const url = new URL(window.location.href)
  url.searchParams.set('round', String(round))
  window.history.replaceState({}, '', url)
})

async function load(): Promise<void> {
  const [defects, allTickets] = await Promise.all([listRows('defect'), listRows('reinspection')])
  defect.value = defects.find((item) => Number(item.id) === defectId)
  tickets.value = allTickets
  lifecycle.value = getDefectLifecycle(defect.value, allTickets)
  if (!lifecycle.value?.rounds.some((item) => item.round === selectedRound.value)) {
    selectedRound.value = lifecycle.value?.currentRound ?? 1
  }
}

void load()
</script>

<style scoped>
.defect-card, .round-panel { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 16px 18px; margin-bottom: 16px; }
.defect-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin: 0; }
dt { font-size: 12px; color: var(--muted); font-weight: 600; }
dd { margin: 2px 0 0; font-size: 14px; }
.round-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
.round-tab { border: 1px solid var(--border); background: #fff; border-radius: 999px; padding: 8px 16px; min-height: 40px; cursor: pointer; }
.round-tab.active { background: var(--brand); color: #fff; border-color: var(--brand); }
.round-tab.closed:not(.active) { opacity: 0.7; }
.round-head { display: flex; align-items: center; gap: 10px; }
.badge { padding: 2px 10px; border-radius: 999px; font-size: 12px; }
.badge-archived { background: #e5e7eb; color: #374151; }
.badge-active { background: #dcfce7; color: #166534; }
.sub-panel { border-top: 1px solid var(--border); padding-top: 10px; margin-top: 10px; }
.sub-panel h4 { margin: 0 0 6px; font-size: 14px; }
.ok { color: #166534; }
.warn { color: #9a3412; }
.round-actions { margin-top: 14px; }
</style>
