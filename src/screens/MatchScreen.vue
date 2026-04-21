<template>
  <div class="match-screen">
    <TopBar :subtitle="tripLabel" title="On your route">
      <template #leading>
        <button class="icon-btn" @click="router.push('/trip/new')">
          <Settings :size="22" color="var(--ink-2)"/>
        </button>
      </template>
      <template #trailing>
        <div class="accepted-badge" v-if="trip.acceptedParcels.length">
          {{ trip.acceptedParcels.length }}
        </div>
      </template>
    </TopBar>

    <!-- empty state -->
    <div v-if="parcels.available.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <div class="empty-title">All caught up!</div>
      <div class="empty-sub">No more parcels on this route right now.</div>
      <CBtn variant="ghost" @click="parcels.reset()">Refresh</CBtn>
    </div>

    <template v-else>
      <div class="deck-area">
        <!-- back card -->
        <div class="parcel-card back-card" v-if="nextParcel">
          <ParcelCardInner :parcel="nextParcel"/>
        </div>

        <!-- front card -->
        <div
          class="parcel-card"
          :style="cardStyle"
          @pointerdown="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
          @pointercancel="onUp"
          ref="cardEl"
        >
          <ParcelCardInner :parcel="currentParcel"/>
          <div class="stamp stamp-take" :style="{ opacity: takeOp }">Take it</div>
          <div class="stamp stamp-pass" :style="{ opacity: passOp }">Pass</div>
        </div>
      </div>

      <div class="action-row">
        <button class="btn-pass" @click="commit(-1)"><X :size="26" stroke-width="2"/></button>
        <button class="btn-info" @click="showDetail = true"><Info :size="20" stroke-width="2"/></button>
        <button class="btn-take" @click="commit(1)"><Check :size="30" stroke-width="2.5"/></button>
      </div>
    </template>

    <!-- match modal -->
    <Transition name="fade">
      <div v-if="matched" class="overlay" @click.self="matched = null">
        <div class="match-sheet">
          <div class="match-emoji">🎉</div>
          <div class="match-title">Match!</div>
          <div class="match-body">
            <strong>{{ matched.sender }}</strong> will hand you the parcel before your flight.<br/>
            You'll earn <span class="match-pay">{{ matched.pay }} TND</span> on delivery.
          </div>
          <div class="match-parcel-row">
            <CChip>{{ matched.weight }} kg</CChip>
            <CChip>{{ matched.dims }}</CChip>
            <CChip v-for="t in matched.tags" :key="t" variant="accent">{{ t }}</CChip>
          </div>
          <div style="display:grid;gap:8px;grid-template-columns:1fr 1fr;margin-top:4px">
            <CBtn variant="ghost" @click="matched = null">Keep swiping</CBtn>
            <CBtn @click="goToPack">Pack it in</CBtn>
          </div>
        </div>
      </div>
    </Transition>

    <!-- detail sheet -->
    <Transition name="slide-up">
      <div v-if="showDetail && currentParcel" class="overlay" @click.self="showDetail = false">
        <div class="detail-sheet">
          <div class="detail-header">
            <div class="detail-title">{{ currentParcel.title }}</div>
            <button class="icon-btn" @click="showDetail = false"><X :size="20"/></button>
          </div>
          <div class="kv-list">
            <div class="kv"><span>Sender</span><strong>{{ currentParcel.sender }}</strong></div>
            <div class="kv"><span>Weight</span><strong>{{ currentParcel.weight }} kg</strong></div>
            <div class="kv"><span>Dimensions</span><strong>{{ currentParcel.dims }}</strong></div>
            <div class="kv"><span>Category</span><strong>{{ currentParcel.category }}</strong></div>
            <div class="kv"><span>Payout</span><strong style="color:var(--accent)">{{ currentParcel.pay }} TND</strong></div>
          </div>
          <div style="display:grid;gap:8px;grid-template-columns:1fr 1fr">
            <CBtn variant="danger" @click="commit(-1); showDetail=false">Pass</CBtn>
            <CBtn @click="commit(1); showDetail=false">Accept</CBtn>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { Settings, X, Check, Info } from 'lucide-vue-next'
import { useTripStore }   from '../stores/trip'
import { useParcelStore } from '../stores/parcels'
import TopBar         from '../components/TopBar.vue'
import CBtn           from '../components/CBtn.vue'
import CChip          from '../components/CChip.vue'
import ParcelCardInner from '../components/ParcelCardInner.vue'

const router  = useRouter()
const trip    = useTripStore()
const parcels = useParcelStore()

const cardEl     = ref(null)
const dragX      = ref(0)
const isDragging = ref(false)
const startX     = ref(0)
const matched    = ref(null)
const showDetail = ref(false)
const deckIdx    = ref(0)

const available     = computed(() => parcels.available)
const currentParcel = computed(() => available.value[deckIdx.value % Math.max(available.value.length, 1)])
const nextParcel    = computed(() => available.value[(deckIdx.value + 1) % Math.max(available.value.length, 1)])
const tripLabel     = computed(() => trip.current ? `${trip.current.from} → ${trip.current.to} · ${trip.current.date}` : 'Set your trip first')

const cardStyle = computed(() => ({
  transform: `translate(${dragX.value}px, ${Math.abs(dragX.value) * 0.04}px) rotate(${dragX.value * 0.05}deg)`,
  transition: isDragging.value ? 'none' : 'transform 280ms cubic-bezier(0.34,1.3,0.64,1)',
  cursor: isDragging.value ? 'grabbing' : 'grab',
}))
const takeOp = computed(() => Math.max(0, Math.min(1, dragX.value / 90)))
const passOp = computed(() => Math.max(0, Math.min(1, -dragX.value / 90)))

function onDown(e) {
  startX.value = e.clientX
  isDragging.value = true
  dragX.value = 0
  cardEl.value?.setPointerCapture(e.pointerId)
}
function onMove(e) {
  if (!isDragging.value) return
  dragX.value = e.clientX - startX.value
}
function onUp() {
  if (!isDragging.value) return
  isDragging.value = false
  if (Math.abs(dragX.value) > 90) commit(dragX.value > 0 ? 1 : -1)
  else dragX.value = 0
}

function commit(dir) {
  isDragging.value = false
  const parcel = currentParcel.value
  dragX.value = dir * 480
  setTimeout(() => {
    if (dir > 0) {
      trip.acceptParcel(parcel)
      parcels.markMatched(parcel.id)
      matched.value = parcel
    } else {
      parcels.rejectParcel(parcel.id)
    }
    deckIdx.value++
    dragX.value = 0
  }, 240)
}

function goToPack() {
  matched.value = null
  router.push('/pack')
}
</script>

<style scoped>
.match-screen { flex:1; display:flex; flex-direction:column; overflow:hidden; }
.icon-btn { background:none; border:none; cursor:pointer; display:flex; padding:0; }

.accepted-badge {
  min-width:22px; height:22px; border-radius:999px;
  background:var(--accent); color:#fff;
  font-size:11px; font-weight:700;
  display:flex; align-items:center; justify-content:center;
}

.deck-area { position:relative; flex:1; margin:0 20px 8px; min-height:0; }
.parcel-card {
  position:absolute; inset:0;
  background:var(--surface); border-radius:24px; overflow:hidden;
  display:flex; flex-direction:column;
  user-select:none; touch-action:none;
  box-shadow:var(--shadow-md);
}
.back-card { transform:scale(0.94); opacity:0.7; z-index:1; }

.stamp {
  position:absolute; top:22px;
  font-family:var(--font-display); font-size:34px; font-weight:800;
  letter-spacing:0.02em; text-transform:uppercase;
  padding:4px 12px; border-radius:8px; pointer-events:none;
}
.stamp-take { left:18px;  transform:rotate(-14deg); color:var(--accent); border:4px solid var(--accent); }
.stamp-pass { right:18px; transform:rotate(14deg);  color:var(--danger); border:4px solid var(--danger); }

.action-row { display:flex; justify-content:center; align-items:center; gap:14px; padding:12px 0 4px; flex-shrink:0; }
.btn-pass,.btn-take,.btn-info {
  border:0; cursor:pointer; border-radius:999px;
  display:flex; align-items:center; justify-content:center;
  transition:transform 80ms;
}
.btn-pass:active,.btn-take:active,.btn-info:active { transform:scale(0.92); }
.btn-pass { width:54px;height:54px; background:var(--surface); color:var(--danger); box-shadow:var(--shadow-sm); border:1.5px solid var(--line-strong); }
.btn-info { width:42px;height:42px; background:var(--surface); color:var(--ink-3); box-shadow:var(--shadow-xs); border:1.5px solid var(--line); }
.btn-take { width:70px;height:70px; background:var(--accent); color:#fff; box-shadow:var(--shadow-accent); }

/* overlay */
.overlay { position:absolute;inset:0;background:rgba(14,26,18,0.55);backdrop-filter:blur(8px);z-index:50;display:flex;align-items:flex-end; }
.match-sheet,.detail-sheet {
  background:var(--paper); border-radius:24px 24px 0 0;
  padding:24px 24px 32px; width:100%; display:grid; gap:14px;
}
.match-emoji { font-size:40px; text-align:center; }
.match-title { font-family:var(--font-display); font-size:36px; font-weight:800; letter-spacing:-0.02em; text-align:center; color:var(--ink); }
.match-body { font-size:14px; color:var(--ink-3); line-height:1.55; text-align:center; }
.match-pay { font-family:var(--font-mono); font-size:18px; font-weight:600; color:var(--accent); }
.match-parcel-row { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; }
.detail-header { display:flex;align-items:center;justify-content:space-between; }
.detail-title { font-family:var(--font-display);font-size:22px;font-weight:700;letter-spacing:-0.02em;text-transform:uppercase;color:var(--ink); }
.kv-list { display:grid; gap:0; }
.kv { display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--line-subtle);font-size:13px;color:var(--ink-3); }
.kv:last-child { border-bottom:0; }
.kv strong { color:var(--ink); }

.empty-state { flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:40px; }
.empty-icon { font-size:52px; }
.empty-title { font-family:var(--font-display);font-size:26px;font-weight:700;letter-spacing:-0.02em;color:var(--ink); }
.empty-sub { font-size:14px;color:var(--ink-3);text-align:center; }

.fade-enter-active,.fade-leave-active { transition:opacity 200ms; }
.fade-enter-from,.fade-leave-to { opacity:0; }
.slide-up-enter-active,.slide-up-leave-active { transition:transform 240ms var(--ease-out),opacity 200ms; }
.slide-up-enter-from,.slide-up-leave-to { transform:translateY(24px);opacity:0; }
</style>
