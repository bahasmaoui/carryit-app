<template>
  <div class="pack-screen">
    <TopBar subtitle="Your load" title="Pack it in">
      <template #trailing>
        <button class="icon-btn" @click="router.push('/checkout')" v-if="trip.acceptedParcels.length">
          <div class="checkout-pill">
            <ArrowRight :size="14"/>
            Pay out
          </div>
        </button>
      </template>
    </TopBar>

    <!-- empty -->
    <div v-if="trip.acceptedParcels.length === 0" class="empty-state">
      <div class="empty-icon">📦</div>
      <div class="empty-title">No parcels yet</div>
      <div class="empty-sub">Go to Match and accept some parcels first.</div>
      <CBtn @click="router.push('/match')">Start matching</CBtn>
    </div>

    <template v-else>
      <div class="pack-scroll">
        <!-- stats -->
        <div class="stats-row">
          <div class="stat">
            <div class="stat-label">Fill</div>
            <div class="stat-val">{{ trip.fillPct }}<span class="stat-unit">%</span></div>
          </div>
          <div class="stat">
            <div class="stat-label">Weight</div>
            <div class="stat-val">{{ trip.totalWeight.toFixed(1) }}<span class="stat-unit">kg</span></div>
          </div>
          <div class="stat" style="cursor:pointer" @click="router.push('/checkout')">
            <div class="stat-label">Payout</div>
            <div class="stat-val accent">{{ trip.totalPayout }}<span class="stat-unit"> TND</span></div>
          </div>
        </div>

        <!-- bin -->
        <div class="bin" ref="binEl"
          @pointermove="onMove" @pointerup="onUp" @pointerleave="onUp">
          <div v-for="i in 8" :key="'v'+i" class="grid-line v" :style="{ left: (i-1)*40+'px' }"/>
          <div v-for="i in 5" :key="'h'+i" class="grid-line h" :style="{ top: (i-1)*40+'px' }"/>
          <div
            v-for="b in boxes" :key="b.id"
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

        <!-- controls -->
        <CBtn variant="dark" style="width:100%" @click="arrange">
          <template #icon><Wand2 :size="17"/></template>
          Arrange it for me
        </CBtn>

        <!-- parcel list -->
        <div class="parcel-list">
          <div v-for="p in trip.acceptedParcels" :key="p.id" class="parcel-row">
            <div class="p-info">
              <div class="p-title">{{ p.title }}</div>
              <div class="p-meta">{{ p.weight }} kg · {{ p.dims }}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="p-pay">{{ p.pay }} TND</span>
              <button class="remove-btn" @click="trip.removeParcel(p.id)">
                <X :size="14"/>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="footer">
        <CBtn size="lg" style="width:100%" @click="router.push('/checkout')">
          Claim {{ trip.totalPayout }} TND
          <template #icon><ArrowRight :size="18"/></template>
        </CBtn>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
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
const drag = { id: null, dx: 0, dy: 0 }

const BIN_W = 320, BIN_H = 200

const COLORS = [
  { color: '#EADFCF', stroke: '#8C6E3D' },
  { color: '#D9E3ED', stroke: '#3E6B8E' },
  { color: '#F4E3D1', stroke: '#C47A3A' },
  { color: '#FBDCDE', stroke: '#B22E33' },
  { color: '#E8F0DC', stroke: '#3D6020' },
  { color: '#E3E3F4', stroke: '#3A3A8C' },
  { color: '#F9EDF4', stroke: '#8C3A70' },
  { color: '#F4EAD1', stroke: '#7A5E20' },
]

const OPTIMAL_XY = [
  { x: 0, y: 0 }, { x: 120, y: 0 }, { x: 0, y: 100 }, { x: 120, y: 100 },
  { x: 200, y: 0 }, { x: 240, y: 100 }, { x: 160, y: 60 }, { x: 280, y: 0 },
]

const boxes = computed(() =>
  trip.acceptedParcels.map((p, i) => ({
    id: p.id,
    label: p.title.split(' ')[0],
    w: Math.min(p.w ?? 80, BIN_W),
    h: Math.min(p.h ?? 60, BIN_H),
    x: OPTIMAL_XY[i % OPTIMAL_XY.length].x,
    y: OPTIMAL_XY[i % OPTIMAL_XY.length].y,
    color: COLORS[i % COLORS.length].color,
    stroke: COLORS[i % COLORS.length].stroke,
  }))
)

const _pos = ref({})
const liveBoxes = computed(() =>
  boxes.value.map(b => ({ ...b, ...((_pos.value[b.id]) ?? {}) }))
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
  _pos.value = {
    ..._pos.value,
    [drag.id]: {
      x: Math.max(0, Math.min(BIN_W - b.w, e.clientX - rect.left - drag.dx)),
      y: Math.max(0, Math.min(BIN_H - b.h, e.clientY - rect.top  - drag.dy)),
    }
  }
}
function onUp() { drag.id = null; dragging.value = null }

function arrange() {
  thinking.value = true
  setTimeout(() => { _pos.value = {}; thinking.value = false }, 700)
}
</script>

<style scoped>
.pack-screen { flex:1;display:flex;flex-direction:column;overflow:hidden; }
.icon-btn { background:none;border:none;cursor:pointer;display:flex;padding:0; }
.checkout-pill {
  display:flex;align-items:center;gap:4px;
  background:var(--accent);color:#fff;
  font-size:11px;font-weight:700;
  padding:5px 10px;border-radius:999px;
}
.pack-scroll { flex:1;overflow-y:auto;padding:4px 20px 20px;display:grid;gap:14px;align-content:start; }
.footer { padding:12px 20px 20px;border-top:1px solid var(--line-subtle); }

.stats-row { display:flex;gap:8px; }
.stat { flex:1;background:var(--surface);border-radius:14px;padding:12px 14px;box-shadow:var(--shadow-xs); }
.stat-label { font-size:9px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-3); }
.stat-val { font-family:var(--font-mono);font-size:20px;font-weight:500;color:var(--ink); }
.stat-val.accent { color:var(--accent); }
.stat-unit { font-size:11px;color:var(--ink-3); }

.bin { position:relative;width:320px;height:200px;margin:0 auto;background:var(--paper-2);border-radius:12px;border:1.5px dashed var(--line-strong);overflow:hidden;touch-action:none; }
.grid-line { position:absolute;background:rgba(0,0,0,0.03); }
.grid-line.v { top:0;bottom:0;width:1px; }
.grid-line.h { left:0;right:0;height:1px; }
.box { position:absolute;border-radius:8px;cursor:grab;touch-action:none;display:flex;align-items:center;justify-content:center;font-family:var(--font-sans);font-size:10px;font-weight:700;user-select:none; }
.box:active { cursor:grabbing; }
.thinking { position:absolute;inset:0;background:rgba(14,26,18,0.45);backdrop-filter:blur(4px);border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--font-mono);font-size:11px;letter-spacing:0.14em;text-transform:uppercase; }

.parcel-list { display:grid;gap:1px;background:var(--line-subtle);border-radius:14px;overflow:hidden; }
.parcel-row { display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--surface); }
.p-title { font-size:13px;font-weight:600;color:var(--ink); }
.p-meta { font-size:11px;color:var(--ink-3); }
.p-pay { font-family:var(--font-mono);font-size:13px;font-weight:600;color:var(--accent); }
.remove-btn { background:none;border:none;cursor:pointer;color:var(--ink-3);display:flex;padding:4px; }

.empty-state { flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px; }
.empty-icon { font-size:52px; }
.empty-title { font-family:var(--font-display);font-size:26px;font-weight:700;letter-spacing:-0.02em;color:var(--ink); }
.empty-sub { font-size:14px;color:var(--ink-3);text-align:center; }

.fade-enter-active,.fade-leave-active { transition:opacity 200ms; }
.fade-enter-from,.fade-leave-to { opacity:0; }
</style>
