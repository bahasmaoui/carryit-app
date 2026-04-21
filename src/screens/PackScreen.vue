<template>
  <div class="pack-screen">
    <TopBar subtitle="Your load · Fri" title="Pack it in">
      <template #leading>
        <button class="icon-btn" @click="emit('back')"><ArrowLeft :size="22" color="var(--ink-2)"/></button>
      </template>
      <template #trailing>
        <button class="icon-btn"><Settings :size="22" color="var(--ink-2)"/></button>
      </template>
    </TopBar>

    <div class="pack-scroll">
      <!-- stats row -->
      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-label">Fill</div>
          <div class="stat-val">{{ fillPct }}%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Weight</div>
          <div class="stat-val">6.4<span class="stat-unit">/8 kg</span></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Payout</div>
          <div class="stat-val" style="color:var(--accent)">165 <span class="stat-unit">TND</span></div>
        </div>
      </div>

      <!-- bin -->
      <div
        class="bin"
        ref="binRef"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointerleave="onPointerUp"
      >
        <!-- grid lines -->
        <div v-for="i in 8" :key="'v'+i" class="grid-v" :style="{ left: (i-1)*40+'px' }"/>
        <div v-for="i in 5" :key="'h'+i" class="grid-h" :style="{ top: (i-1)*40+'px' }"/>

        <!-- boxes -->
        <div
          v-for="b in boxes"
          :key="b.id"
          class="pack-box"
          :style="{
            left: b.x+'px', top: b.y+'px',
            width: b.w+'px', height: b.h+'px',
            background: b.color,
            border: `1.5px solid ${b.stroke}`,
            color: b.stroke,
            boxShadow: dragging === b.id ? 'var(--shadow-md)' : 'var(--shadow-xs)',
            transform: dragging === b.id ? 'scale(1.03)' : 'scale(1)',
            transition: dragging === b.id ? 'none' : 'all 320ms var(--ease-out)',
          }"
          @pointerdown="onPointerDown($event, b.id)"
        >
          {{ b.label }}
        </div>

        <!-- thinking overlay -->
        <Transition name="fade">
          <div v-if="thinking" class="thinking-overlay">Arranging…</div>
        </Transition>
      </div>

      <CBtn variant="dark" style="width:100%" @click="arrangeForMe">
        <template #icon><Wand2 :size="18"/></template>
        Arrange it for me
      </CBtn>

      <div class="hint-box">
        Drag parcels to arrange them. Tap
        <strong style="color:var(--ink)">Arrange it for me</strong>
        and CarryIt AI will pack them for you.
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { ArrowLeft, Settings, Wand2 } from 'lucide-vue-next'
import TopBar from '../components/TopBar.vue'
import CBtn from '../components/CBtn.vue'

const emit = defineEmits(['back'])

const BIN_W = 320
const BIN_H = 200

const boxes = ref([
  { id: 'b1', label: 'Pottery', w: 120, h: 80,  x: 20,  y: 20,  color: '#EADFCF', stroke: '#8C6E3D' },
  { id: 'b2', label: 'Docs',    w: 80,  h: 40,  x: 160, y: 20,  color: '#D9E3ED', stroke: '#3E6B8E' },
  { id: 'b3', label: 'Gift',    w: 100, h: 60,  x: 20,  y: 120, color: '#F4E3D1', stroke: '#C47A3A' },
  { id: 'b4', label: 'Books',   w: 140, h: 100, x: 160, y: 80,  color: '#FBDCDE', stroke: '#B22E33' },
])

const OPTIMAL = { b1: { x:0,y:0 }, b4: { x:120,y:0 }, b3: { x:0,y:80 }, b2: { x:120,y:100 } }

const dragging  = ref(null)
const thinking  = ref(false)
const binRef    = ref(null)
const dragState = reactive({ id: null, dx: 0, dy: 0 })

const fillPct = computed(() => {
  const used = boxes.value.reduce((s, b) => s + b.w * b.h, 0)
  return Math.round(used / (BIN_W * BIN_H) * 100)
})

function onPointerDown(e, id) {
  const box  = boxes.value.find(b => b.id === id)
  const rect = binRef.value.getBoundingClientRect()
  dragState.id = id
  dragState.dx = e.clientX - rect.left - box.x
  dragState.dy = e.clientY - rect.top  - box.y
  dragging.value = id
  e.target.setPointerCapture?.(e.pointerId)
}
function onPointerMove(e) {
  if (!dragState.id) return
  const rect = binRef.value.getBoundingClientRect()
  const { id, dx, dy } = dragState
  boxes.value = boxes.value.map(b => {
    if (b.id !== id) return b
    return {
      ...b,
      x: Math.max(0, Math.min(BIN_W - b.w, e.clientX - rect.left - dx)),
      y: Math.max(0, Math.min(BIN_H - b.h, e.clientY - rect.top  - dy)),
    }
  })
}
function onPointerUp() {
  dragState.id = null
  dragging.value = null
}

function arrangeForMe() {
  thinking.value = true
  setTimeout(() => {
    boxes.value = boxes.value.map(b => ({ ...b, ...(OPTIMAL[b.id] ?? {}) }))
    thinking.value = false
  }, 900)
}
</script>

<style scoped>
.pack-screen { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }

.pack-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 0 20px 20px;
  display: grid;
  gap: 16px;
  align-content: start;
}

.stats-row { display: flex; gap: 8px; }
.stat-card {
  flex: 1;
  background: var(--surface);
  border-radius: 14px;
  padding: 12px 14px;
  box-shadow: var(--shadow-xs);
}
.stat-label {
  font-size: 9px; font-weight: 600;
  letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--ink-3);
}
.stat-val { font-family: var(--font-mono); font-size: 18px; font-weight: 500; color: var(--ink); }
.stat-unit { font-size: 11px; color: var(--ink-3); }

.bin {
  position: relative;
  width: 320px;
  height: 200px;
  margin: 0 auto;
  background: var(--paper-2);
  border-radius: 12px;
  border: 1.5px dashed var(--line-strong);
  touch-action: none;
  overflow: hidden;
}
.grid-v {
  position: absolute;
  top: 0; bottom: 0;
  width: 1px;
  background: rgba(0,0,0,0.03);
}
.grid-h {
  position: absolute;
  left: 0; right: 0;
  height: 1px;
  background: rgba(0,0,0,0.03);
}
.pack-box {
  position: absolute;
  border-radius: 8px;
  cursor: grab;
  touch-action: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: -0.01em;
  user-select: none;
}
.pack-box:active { cursor: grabbing; }

.thinking-overlay {
  position: absolute;
  inset: 0;
  background: rgba(14,26,18,0.4);
  backdrop-filter: blur(4px);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.hint-box {
  background: var(--surface);
  border-radius: 14px;
  padding: 14px;
  font-size: 12px;
  color: var(--ink-3);
  line-height: 1.5;
  border: 1px solid var(--line-subtle);
}
.fade-enter-active, .fade-leave-active { transition: opacity 200ms; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
