<template>
  <div class="pack-screen">
    <!-- Mobile topbar -->
    <TopBar class="mobile-only" subtitle="Your load" title="Pack it in"/>

    <!-- Desktop header -->
    <div class="desktop-header desktop-only">
      <div>
        <h1 class="page-title">Pack it in</h1>
        <p class="page-sub">Arrange your accepted parcels</p>
      </div>
      <CBtn v-if="trip.acceptedParcels.length" @click="router.push('/checkout')">
        Claim {{ trip.totalPayout }} TND
        <template #icon><ArrowRight :size="16"/></template>
      </CBtn>
    </div>

    <!-- Empty -->
    <div v-if="trip.acceptedParcels.length === 0" class="empty-state">
      <div class="empty-icon">📦</div>
      <div class="empty-title">No parcels yet</div>
      <div class="empty-sub">Go to Match and accept some parcels first.</div>
      <CBtn @click="router.push('/match')">Start matching</CBtn>
    </div>

    <template v-else>
      <div class="pack-body">
        <!-- Left: bin + controls -->
        <div class="bin-col">
          <div class="stats-row">
            <div class="stat">
              <div class="stat-label">Fill</div>
              <div class="stat-val">{{ trip.fillPct }}<span class="stat-unit">%</span></div>
            </div>
            <div class="stat">
              <div class="stat-label">Weight</div>
              <div class="stat-val">{{ trip.totalWeight.toFixed(1) }}<span class="stat-unit">kg</span></div>
            </div>
            <div class="stat">
              <div class="stat-label">Payout</div>
              <div class="stat-val accent">{{ trip.totalPayout }}<span class="stat-unit"> TND</span></div>
            </div>
          </div>

          <!-- Bin -->
          <div class="bin-wrapper">
            <div class="bin" ref="binEl"
              :style="{ width: binW+'px', height: binH+'px' }"
              @pointermove="onMove" @pointerup="onUp" @pointerleave="onUp">
              <div v-for="i in gridCols" :key="'v'+i" class="grid-line v" :style="{ left: (i-1)*40+'px' }"/>
              <div v-for="i in gridRows" :key="'h'+i" class="grid-line h" :style="{ top: (i-1)*40+'px' }"/>
              <div
                v-for="b in liveBoxes" :key="b.id"
                class="box"
                :style="{
                  left: b.x+'px', top: b.y+'px', width: b.w+'px', height: b.h+'px',
                  background: b.color, border: `1.5px solid ${b.stroke}`, color: b.stroke,
                  transform: dragging===b.id ? 'scale(1.04)' : 'scale(1)',
                  boxShadow: dragging===b.id ? 'var(--shadow-md)' : 'var(--shadow-xs)',
                  transition: dragging===b.id ? 'none' : 'all 300ms var(--ease-out)',
                  zIndex: dragging===b.id ? 10 : 1,
                }"
                @pointerdown="onDown($event, b.id)"
              >{{ b.label }}</div>
              <Transition name="fade">
                <div v-if="thinking" class="thinking">Arranging…</div>
              </Transition>
            </div>
          </div>

          <CBtn variant="dark" style="width:100%;max-width:var(--bin-max-w,320px);margin:0 auto" @click="arrange">
            <template #icon><Wand2 :size="17"/></template>
            Arrange it for me
          </CBtn>
        </div>

        <!-- Right: parcel list -->
        <div class="parcel-col">
          <div class="panel-label">Accepted parcels</div>
          <div class="parcel-list">
            <div v-for="p in trip.acceptedParcels" :key="p.id" class="parcel-row">
              <div class="pr-dot" :style="{ background: p.thumb }"/>
              <div class="pr-info">
                <div class="pr-title">{{ p.title }}</div>
                <div class="pr-meta">{{ p.weight }} kg · {{ p.dims }}</div>
                <div class="pr-tags">
                  <span v-for="t in p.tags" :key="t" class="ptag">{{ t }}</span>
                </div>
              </div>
              <div class="pr-right">
                <span class="pr-pay">{{ p.pay }} TND</span>
                <button class="remove-btn" @click="trip.removeParcel(p.id)"><X :size="14"/></button>
              </div>
            </div>
          </div>

          <div class="payout-card">
            <div class="payout-row"><span>Subtotal</span><span class="mono">{{ trip.totalPayout }} TND</span></div>
            <div class="payout-row"><span>CarryIt fee (5%)</span><span class="mono red">-{{ Math.round(trip.totalPayout * 0.05) }} TND</span></div>
            <div class="payout-divider"/>
            <div class="payout-row total"><span>You receive</span><strong class="mono accent">{{ Math.round(trip.totalPayout * 0.95) }} TND</strong></div>
          </div>

          <CBtn size="lg" style="width:100%" @click="router.push('/checkout')">
            Claim payout
            <template #icon><ArrowRight :size="17"/></template>
          </CBtn>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Wand2, X } from 'lucide-vue-next'
import { useTripStore } from '../stores/trip'
import TopBar from '../components/TopBar.vue'
import CBtn   from '../components/CBtn.vue'

const router  = useRouter()
const trip    = useTripStore()
const binEl   = ref(null)
const dragging = ref(null)
const thinking = ref(false)
const drag    = { id: null, dx: 0, dy: 0 }
const _pos    = ref({})

const isDesktop = () => window.innerWidth >= 768
const binW = computed(() => isDesktop() ? 560 : 320)
const binH = computed(() => isDesktop() ? 280 : 200)
const gridCols = computed(() => Math.floor(binW.value / 40))
const gridRows = computed(() => Math.floor(binH.value / 40))

const COLORS = [
  { color: '#EADFCF', stroke: '#8C6E3D' }, { color: '#D9E3ED', stroke: '#3E6B8E' },
  { color: '#F4E3D1', stroke: '#C47A3A' }, { color: '#FBDCDE', stroke: '#B22E33' },
  { color: '#E8F0DC', stroke: '#3D6020' }, { color: '#E3E3F4', stroke: '#3A3A8C' },
  { color: '#F9EDF4', stroke: '#8C3A70' }, { color: '#F4EAD1', stroke: '#7A5E20' },
]
const OPTIMAL = [
  { x: 0, y: 0 }, { x: 140, y: 0 }, { x: 0, y: 140 }, { x: 140, y: 140 },
  { x: 280, y: 0 }, { x: 280, y: 140 }, { x: 420, y: 0 }, { x: 420, y: 140 },
]

const baseBoxes = computed(() =>
  trip.acceptedParcels.map((p, i) => ({
    id: p.id, label: p.title.split(' ')[0],
    w: Math.min(p.w ?? 80, binW.value),
    h: Math.min(p.h ?? 60, binH.value),
    x: OPTIMAL[i % OPTIMAL.length].x,
    y: OPTIMAL[i % OPTIMAL.length].y,
    color: COLORS[i % COLORS.length].color,
    stroke: COLORS[i % COLORS.length].stroke,
  }))
)

const liveBoxes = computed(() =>
  baseBoxes.value.map(b => ({ ...b, ...(_pos.value[b.id] ?? {}) }))
)

function onDown(e, id) {
  const rect = binEl.value.getBoundingClientRect()
  const b = liveBoxes.value.find(b => b.id === id)
  drag.id = id; drag.dx = e.clientX - rect.left - b.x; drag.dy = e.clientY - rect.top - b.y
  dragging.value = id
  e.target.setPointerCapture(e.pointerId)
}
function onMove(e) {
  if (!drag.id) return
  const rect = binEl.value.getBoundingClientRect()
  const b = liveBoxes.value.find(b => b.id === drag.id)
  _pos.value = { ..._pos.value, [drag.id]: {
    x: Math.max(0, Math.min(binW.value - b.w, e.clientX - rect.left - drag.dx)),
    y: Math.max(0, Math.min(binH.value - b.h, e.clientY - rect.top  - drag.dy)),
  }}
}
function onUp() { drag.id = null; dragging.value = null }
function arrange() {
  thinking.value = true
  setTimeout(() => { _pos.value = {}; thinking.value = false }, 700)
}
</script>

<style scoped>
.pack-screen { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.mobile-only  { display: flex; }
.desktop-only { display: none; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }

.pack-body { flex: 1; display: flex; overflow: hidden; min-height: 0; }

/* Bin column */
.bin-col { flex: 1; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; padding: 12px 20px 80px; }
.stats-row { display: flex; gap: 8px; }
.stat { flex: 1; background: var(--surface); border-radius: 14px; padding: 12px 14px; box-shadow: var(--shadow-xs); }
.stat-label { font-size: 9px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); }
.stat-val  { font-family: var(--font-mono); font-size: 20px; font-weight: 500; color: var(--ink); }
.stat-val.accent { color: var(--accent); }
.stat-unit { font-size: 11px; color: var(--ink-3); }

.bin-wrapper { display: flex; justify-content: center; }
.bin { position: relative; background: var(--paper-2); border-radius: 14px; border: 1.5px dashed var(--line-strong); overflow: hidden; touch-action: none; }
.grid-line { position: absolute; background: rgba(0,0,0,0.03); }
.grid-line.v { top: 0; bottom: 0; width: 1px; }
.grid-line.h { left: 0; right: 0; height: 1px; }
.box { position: absolute; border-radius: 8px; cursor: grab; touch-action: none; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; user-select: none; }
.box:active { cursor: grabbing; }
.thinking { position: absolute; inset: 0; background: rgba(14,26,18,0.45); backdrop-filter: blur(4px); border-radius: 14px; display: flex; align-items: center; justify-content: center; color: #fff; font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; }

/* Right column */
.parcel-col { display: none; }
.panel-label { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 12px; }
.parcel-list { display: grid; gap: 1px; background: var(--line-subtle); border-radius: 14px; overflow: hidden; }
.parcel-row { display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; background: var(--surface); }
.pr-dot { width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0; }
.pr-info { flex: 1; min-width: 0; }
.pr-title { font-size: 13px; font-weight: 600; color: var(--ink); }
.pr-meta  { font-size: 11px; color: var(--ink-3); }
.pr-tags  { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.ptag { font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 999px; background: var(--accent-soft); color: var(--accent-ink); }
.pr-right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.pr-pay { font-family: var(--font-mono); font-size: 13px; font-weight: 600; color: var(--success); white-space: nowrap; }
.remove-btn { background: none; border: none; cursor: pointer; color: var(--ink-4); display: flex; padding: 2px; }

.payout-card { background: var(--surface); border-radius: 14px; padding: 14px; box-shadow: var(--shadow-xs); }
.payout-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 0; font-size: 13px; color: var(--ink-3); }
.payout-row.total { font-size: 14px; color: var(--ink); font-weight: 600; padding-top: 10px; }
.payout-divider { height: 1px; background: var(--line-strong); margin: 4px 0; }
.mono { font-family: var(--font-mono); }
.red  { color: var(--danger); }
.accent { color: var(--accent) !important; }

/* Desktop header */
.desktop-header { padding: 28px 32px 20px; display: flex; align-items: flex-start; justify-content: space-between; border-bottom: 1px solid var(--line-subtle); flex-shrink: 0; }
.page-title { font-family: var(--font-display); font-size: 32px; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; color: var(--ink); margin: 0; line-height: 1; }
.page-sub   { font-size: 13px; color: var(--ink-3); margin: 4px 0 0; }

.empty-state { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 40px; }
.empty-icon  { font-size: 52px; }
.empty-title { font-family: var(--font-display); font-size: 26px; font-weight: 700; letter-spacing: -0.02em; color: var(--ink); }
.empty-sub   { font-size: 14px; color: var(--ink-3); text-align: center; }

.fade-enter-active, .fade-leave-active { transition: opacity 200ms; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@media (min-width: 768px) {
  .mobile-only  { display: none !important; }
  .desktop-only { display: flex; }

  .pack-body { overflow: visible; }
  .bin-col { padding: 24px 32px; padding-bottom: 32px; }
  .parcel-col { display: flex; flex-direction: column; gap: 14px; width: 320px; border-left: 1px solid var(--line-subtle); padding: 24px 24px; overflow-y: auto; flex-shrink: 0; }
}
</style>
