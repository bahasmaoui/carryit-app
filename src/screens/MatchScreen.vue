<template>
  <div class="match-screen">
    <TopBar subtitle="Tun → Cdg · Fri" title="On your route">
      <template #leading>
        <button class="icon-btn"><Settings :size="22" color="var(--ink-2)"/></button>
      </template>
      <template #trailing>
        <button class="icon-btn"><Search :size="22" color="var(--ink-2)"/></button>
      </template>
    </TopBar>

    <div class="deck-area">
      <!-- next card (behind) -->
      <div class="parcel-card" style="transform: scale(0.94); opacity: 0.7; z-index: 1;">
        <ParcelCardInner :parcel="nextParcel"/>
      </div>

      <!-- current card (draggable) -->
      <div
        class="parcel-card"
        style="z-index: 2"
        :style="currentCardStyle"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        ref="cardRef"
      >
        <ParcelCardInner :parcel="currentParcel"/>
        <!-- stamps -->
        <div class="stamp stamp-take" :style="{ opacity: takeOpacity }">Take it</div>
        <div class="stamp stamp-pass" :style="{ opacity: passOpacity }">Pass</div>
      </div>
    </div>

    <!-- action buttons -->
    <div class="action-row">
      <button class="action-btn action-pass" @click="commit(-1)">
        <X :size="26" stroke-width="2"/>
      </button>
      <button class="action-btn action-take" @click="commit(1)">
        <Check :size="32" stroke-width="2.5"/>
      </button>
    </div>

    <!-- match overlay -->
    <Transition name="match-overlay">
      <div v-if="matched" class="overlay-backdrop" @click="matched = null">
        <div class="match-sheet" @click.stop>
          <div class="match-title">Match <span style="color:var(--accent)">found.</span></div>
          <div class="match-body">
            {{ matched.sender }} will hand you the parcel before your flight. You'll earn
            <strong style="color:var(--ink);font-family:var(--font-mono)">{{ matched.pay }} TND</strong>
            on delivery.
          </div>
          <div style="display:grid;gap:8px;grid-template-columns:1fr 1fr">
            <CBtn variant="ghost" @click="matched = null">Keep swiping</CBtn>
            <CBtn @click="onPackIt">Pack it in</CBtn>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Settings, Search, X, Check } from 'lucide-vue-next'
import TopBar from '../components/TopBar.vue'
import CBtn from '../components/CBtn.vue'
import ParcelCardInner from '../components/ParcelCardInner.vue'

const emit = defineEmits(['tab'])

const PARCELS = [
  { id: 1, title: 'Handmade pottery set', weight: '3.2 kg', dims: '30×20×18 cm', pay: 48, tags: ['Fragile'], sender: 'Ines K.', senderInit: 'IK', thumb: 'linear-gradient(135deg, #EADFCF 0%, #C4A478 100%)', iconColor: '#8C6E3D' },
  { id: 2, title: 'Legal documents',      weight: '0.4 kg', dims: 'A4 envelope',  pay: 30, tags: ['Priority','Signature'], sender: 'Youssef B.', senderInit: 'YB', thumb: 'linear-gradient(135deg, #E3E8DF 0%, #9AAE98 100%)', iconColor: '#3E6B8E' },
  { id: 3, title: 'Birthday gift box',    weight: '1.8 kg', dims: '25×25×15 cm', pay: 35, tags: ['Not urgent'], sender: 'Amira L.', senderInit: 'AL', thumb: 'linear-gradient(135deg, #F4E3D1 0%, #C47A3A 100%)', iconColor: '#C47A3A' },
  { id: 4, title: 'Vintage book collection', weight: '4.5 kg', dims: '35×25×20 cm', pay: 52, tags: ['Heavy'], sender: 'Sami R.', senderInit: 'SR', thumb: 'linear-gradient(135deg, #FBDCDE 0%, #E5484D 100%)', iconColor: '#1F4A2E' },
]

const idx      = ref(0)
const dragX    = ref(0)
const isDrag   = ref(false)
const startX   = ref(0)
const matched  = ref(null)
const cardRef  = ref(null)

const currentParcel = computed(() => PARCELS[idx.value % PARCELS.length])
const nextParcel    = computed(() => PARCELS[(idx.value + 1) % PARCELS.length])

const currentCardStyle = computed(() => {
  const x = dragX.value
  const rotate = x * 0.05
  const dy = Math.abs(x) * 0.04
  return {
    transform: `translate(${x}px, ${dy}px) rotate(${rotate}deg)`,
    transition: isDrag.value ? 'none' : 'transform 280ms cubic-bezier(0.34, 1.3, 0.64, 1)',
    boxShadow: isDrag.value ? 'var(--shadow-xl)' : 'var(--shadow-md)',
    cursor: isDrag.value ? 'grabbing' : 'grab',
  }
})

const takeOpacity = computed(() => Math.max(0, Math.min(1, dragX.value / 100)))
const passOpacity = computed(() => Math.max(0, Math.min(1, -dragX.value / 100)))

function onPointerDown(e) {
  startX.value = e.clientX
  isDrag.value = true
  dragX.value  = 0
  cardRef.value?.setPointerCapture?.(e.pointerId)
}
function onPointerMove(e) {
  if (!isDrag.value) return
  dragX.value = e.clientX - startX.value
}
function onPointerUp() {
  if (!isDrag.value) return
  isDrag.value = false
  if (Math.abs(dragX.value) > 90) commit(dragX.value > 0 ? 1 : -1)
  else dragX.value = 0
}

function commit(dir) {
  isDrag.value = false
  dragX.value  = dir * 500
  setTimeout(() => {
    if (dir > 0) matched.value = currentParcel.value
    idx.value++
    dragX.value = 0
  }, 260)
}

function onPackIt() {
  matched.value = null
  emit('tab', 'pack')
}
</script>


<style scoped>
.match-screen { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }

.deck-area {
  position: relative;
  flex: 1;
  margin: 0 20px 12px;
  min-height: 0;
}
.parcel-card {
  position: absolute;
  inset: 0;
  background: var(--surface);
  border-radius: 24px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  user-select: none;
  touch-action: none;
}

.stamp {
  position: absolute;
  top: 24px;
  font-family: var(--font-display);
  font-size: 36px;
  font-weight: 800;
  letter-spacing: 0.02em;
  padding: 4px 12px;
  border-radius: 8px;
  text-transform: uppercase;
  pointer-events: none;
}
.stamp-take { left: 20px;  transform: rotate(-14deg); color: var(--accent); border: 4px solid var(--accent); }
.stamp-pass { right: 20px; transform: rotate(14deg);  color: var(--danger); border: 4px solid var(--danger); }

.action-row {
  display: flex;
  justify-content: center;
  gap: 18px;
  padding: 16px 0 6px;
  flex-shrink: 0;
}
.action-btn {
  border-radius: 999px;
  border: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 80ms;
}
.action-btn:active { transform: scale(0.93); }
.action-pass {
  width: 56px; height: 56px;
  border: 1.5px solid var(--line-strong);
  background: var(--surface);
  color: var(--danger);
  box-shadow: var(--shadow-sm);
}
.action-take {
  width: 72px; height: 72px;
  background: var(--accent);
  color: #fff;
  box-shadow: var(--shadow-accent);
}

/* overlay */
.overlay-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(14,26,18,0.55);
  backdrop-filter: blur(8px);
  z-index: 50;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.match-sheet {
  background: var(--paper);
  border-radius: 24px 24px 0 0;
  padding: 28px 24px 36px;
  width: 100%;
  display: grid;
  gap: 18px;
}
.match-title {
  font-family: var(--font-display);
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  line-height: 0.95;
  color: var(--ink);
}
.match-body { font-size: 14px; color: var(--ink-3); line-height: 1.5; }

.match-overlay-enter-active, .match-overlay-leave-active { transition: opacity 200ms; }
.match-overlay-enter-from, .match-overlay-leave-to { opacity: 0; }
</style>
