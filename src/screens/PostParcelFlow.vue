<template>
  <div class="post-flow">
    <!-- progress bar -->
    <div class="progress-bar">
      <div v-for="i in 5" :key="i" class="progress-seg" :class="{ done: i < step, active: i === step }"/>
    </div>

    <div class="flow-screen">
      <!-- step 1: scan -->
      <template v-if="step === 1">
        <div class="step-label">Step 1 of 5</div>
        <div class="question">Snap your parcel.<br/>We'll do the rest.</div>
        <div class="scan-frame">
          <div class="parcel-ph"/>
          <div class="reticle">
            <i class="tl"/><i class="tr"/><i class="bl"/><i class="br"/>
          </div>
          <div class="scan-hint">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent-soft)">
              <path d="M12 2l2.5 6.5L21 11l-6.5 2.5L12 20l-2.5-6.5L3 11l6.5-2.5z"/>
            </svg>
            AI auto-measures
          </div>
        </div>
        <div class="shutter" @click="step++">
          <div class="shutter-inner"/>
        </div>
        <div class="row-btns">
          <div class="mini-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
            Upload
          </div>
          <div class="mini-btn" style="color:var(--accent)" @click="step++">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4"/></svg>
            Skip, type it
          </div>
        </div>
      </template>

      <!-- step 2: AI review -->
      <template v-if="step === 2">
        <div class="step-label" style="color:var(--ink-3)">CarryIt AI · 0.8s</div>
        <div class="question">Here's what I see.<br/>Tap anything to fix.</div>
        <div class="ai-card">
          <div class="ai-thumb">
            <div class="ai-tag"><span class="ai-dot"/>AI detected</div>
          </div>
          <div>
            <div class="kv"><span class="kk">Type</span><span class="kv-val">Small box <span class="conf"/></span></div>
            <div class="kv"><span class="kk">Size</span><span class="kv-val">30 × 22 × 12 cm</span></div>
            <div class="kv"><span class="kk">Weight</span><span class="kv-val">~ 2.4 kg</span></div>
            <div class="kv"><span class="kk">Guess</span><span class="kv-val" style="color:var(--accent)">Gift · fragile?</span></div>
          </div>
        </div>
        <CBtn size="md" style="width:100%;margin-top:14px" @click="step++">
          Looks right
          <template #icon><Check :size="16" stroke-width="2.4"/></template>
        </CBtn>
        <button class="ghost-cta" @click="step++">Edit manually</button>
      </template>

      <!-- step 3: dimensions -->
      <template v-if="step === 3">
        <div class="step-label">Dimensions</div>
        <div class="question">Give it a size.</div>
        <div class="box3d">
          <svg viewBox="0 0 180 150" width="170" height="140">
            <defs>
              <linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE4E5"/><stop offset="1" stop-color="#F29BA0"/></linearGradient>
              <linearGradient id="side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5484D"/><stop offset="1" stop-color="#B22E33"/></linearGradient>
              <linearGradient id="front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F29BA0"/><stop offset="1" stop-color="#D03A3F"/></linearGradient>
            </defs>
            <polygon points="30,55 90,20 150,55 90,90" fill="url(#top)"/>
            <polygon points="150,55 150,115 90,150 90,90" fill="url(#side)"/>
            <polygon points="30,55 90,90 90,150 30,115" fill="url(#front)"/>
            <text x="58" y="135" font-family="monospace" font-size="9" fill="#fff" font-weight="600">X</text>
            <text x="118" y="135" font-family="monospace" font-size="9" fill="#fff" font-weight="600">Y</text>
            <text x="88" y="55" font-family="monospace" font-size="9" fill="#5C1418" font-weight="600">Z</text>
          </svg>
        </div>
        <div class="dim-stack">
          <div v-for="(dim, i) in dims" :key="dim.axis"
               class="dim-row" :class="{ on: dimActive === i }"
               @click="dimActive = i">
            <div class="axis">{{ dim.axis }}</div>
            <div class="dim-val">{{ dim.val }}</div>
            <div class="dim-unit">cm {{ dim.label }}</div>
          </div>
        </div>
        <CBtn size="md" style="width:100%" @click="step++">Next</CBtn>
      </template>

      <!-- step 4: weight -->
      <template v-if="step === 4">
        <div class="step-label">Weight</div>
        <div class="question">How heavy?</div>
        <div class="weight-face">
          <div class="weight-big">{{ weightVal }}<span class="weight-unit">kg</span></div>
          <div class="emoji-row">
            <span :class="{ on: weightVal < 1 }">🪶</span>
            <span :class="{ on: weightVal >= 1 && weightVal < 5 }">📦</span>
            <span :class="{ on: weightVal >= 5 && weightVal < 12 }">🧳</span>
            <span :class="{ on: weightVal >= 12 }">🏋️</span>
          </div>
          <div class="weight-hint">{{ weightHint }}</div>
        </div>
        <div class="slider-labels"><span>0</span><span>5</span><span>10</span><span>20 kg</span></div>
        <div class="slider-track">
          <div class="slider-fill" :style="{ width: (weightVal / 20 * 100) + '%' }"/>
          <div class="slider-tick" style="left:25%"/>
          <div class="slider-tick" style="left:50%"/>
          <div class="slider-tick" style="left:75%"/>
          <input type="range" min="0" max="20" step="0.1" v-model="weightVal" class="slider-input"/>
          <div class="slider-thumb" :style="{ left: (weightVal / 20 * 100) + '%' }"/>
        </div>
        <CBtn size="md" style="width:100%;margin-top:8px" @click="step++">Next</CBtn>
      </template>

      <!-- step 5: category -->
      <template v-if="step === 5">
        <div class="step-label">What is it?</div>
        <div class="question">Pick the closest.</div>
        <div class="cat-grid">
          <div v-for="cat in categories" :key="cat.id"
               class="cat-card" :class="{ on: selectedCat === cat.id }"
               @click="selectedCat = cat.id">
            <div v-if="selectedCat === cat.id" class="cat-check">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div class="cat-emoji">{{ cat.emoji }}</div>
            <div>
              <div class="cat-name">{{ cat.name }}</div>
              <div class="cat-sub" :style="{ color: selectedCat === cat.id ? 'var(--accent)' : undefined }">{{ cat.sub }}</div>
            </div>
          </div>
        </div>
        <CBtn size="md" style="width:100%;margin-top:12px" @click="emit('done')">
          Post parcel · 165 TND
          <template #icon><ArrowRight :size="16" stroke-width="2.4"/></template>
        </CBtn>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Check, ArrowRight } from 'lucide-vue-next'
import CBtn from '../components/CBtn.vue'

const emit = defineEmits(['done', 'back'])

const step      = ref(1)
const dimActive = ref(1)
const weightVal = ref(2.4)
const selectedCat = ref('gift')

const dims = [
  { axis: 'X', val: 30, label: 'wide' },
  { axis: 'Y', val: 22, label: 'deep' },
  { axis: 'Z', val: 12, label: 'tall' },
]

const categories = [
  { id: 'gift',      emoji: '🎁', name: 'Gift',      sub: '+0 TND' },
  { id: 'docs',      emoji: '📄', name: 'Documents', sub: 'Fast lane' },
  { id: 'fragile',   emoji: '🫖', name: 'Fragile',   sub: '+8 TND' },
  { id: 'food',      emoji: '🍯', name: 'Food',      sub: '< 48h' },
]

const weightHint = computed(() => {
  const v = Number(weightVal.value)
  if (v < 1)  return 'Light as a feather'
  if (v < 3)  return 'About a bag of sugar'
  if (v < 7)  return 'Like a small carry-on'
  if (v < 12) return 'Getting heavy'
  return 'That\'s a workout'
})
</script>

<style scoped>
.post-flow { flex: 1; display: flex; flex-direction: column; padding: 16px 20px 20px; overflow: hidden; }
.flow-screen { flex: 1; display: flex; flex-direction: column; overflow-y: auto; }

/* progress */
.progress-bar { display: flex; gap: 4px; margin-bottom: 18px; }
.progress-seg { flex: 1; height: 3px; border-radius: 999px; background: var(--line); }
.progress-seg.done   { background: var(--accent); }
.progress-seg.active { background: var(--accent); box-shadow: 0 0 8px rgba(229,72,77,0.5); }

.step-label { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); margin-bottom: 8px; }
.question { font-family: var(--font-display); font-size: 26px; font-weight: 500; line-height: 1.15; letter-spacing: -0.02em; color: var(--ink); margin-bottom: 18px; }

/* scan */
.scan-frame {
  flex: 1;
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  margin-bottom: 14px;
  min-height: 160px;
  background: radial-gradient(80% 60% at 30% 40%, #F4DCCC 0%, transparent 60%),
              radial-gradient(60% 50% at 80% 70%, #E5C8B8 0%, transparent 60%),
              linear-gradient(160deg, #EADED6, #D5BFAE);
}
.parcel-ph {
  position: absolute;
  left: 50%; top: 54%;
  transform: translate(-50%, -50%) rotate(-4deg);
  width: 140px; height: 100px;
  border-radius: 6px;
  background: linear-gradient(160deg, #B88860, #6D4530);
  box-shadow: 0 14px 28px rgba(0,0,0,0.25);
}
.parcel-ph::after {
  content: '';
  position: absolute;
  left: 50%; top: 0; bottom: 0;
  width: 18px;
  background: rgba(232,220,200,0.6);
  transform: translateX(-50%);
}
.reticle { position: absolute; inset: 16px; border-radius: 18px; pointer-events: none; }
.reticle i { position: absolute; width: 18px; height: 18px; border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0,0,0,0.15); }
.reticle i.tl { top:0;left:0;border-right:0;border-bottom:0;border-top-left-radius:8px }
.reticle i.tr { top:0;right:0;border-left:0;border-bottom:0;border-top-right-radius:8px }
.reticle i.bl { bottom:0;left:0;border-right:0;border-top:0;border-bottom-left-radius:8px }
.reticle i.br { bottom:0;right:0;border-left:0;border-top:0;border-bottom-right-radius:8px }
.scan-hint {
  position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%);
  background: rgba(26,17,19,0.7); backdrop-filter: blur(8px);
  color: #fff; font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
  padding: 6px 10px; border-radius: 999px;
  display: inline-flex; align-items: center; gap: 6px;
  white-space: nowrap;
}
.shutter {
  margin: 0 auto;
  width: 58px; height: 58px;
  border-radius: 999px;
  border: 3px solid var(--ink);
  padding: 4px;
  background: var(--paper);
  display: grid; place-items: center;
  cursor: pointer;
}
.shutter-inner { width: 100%; height: 100%; border-radius: 999px; background: var(--accent); box-shadow: inset 0 0 0 2px rgba(255,255,255,0.9); }
.row-btns { display: flex; justify-content: space-around; align-items: center; padding-top: 10px; }
.mini-btn {
  color: var(--ink-3);
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.08em; text-transform: uppercase;
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  cursor: pointer;
  background: none; border: none;
}

/* ai review */
.ai-card { background: var(--surface); border-radius: 20px; padding: 14px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 10px; }
.ai-thumb {
  height: 80px; border-radius: 14px; position: relative; overflow: hidden;
  background: linear-gradient(160deg, #EADED6, #B88860);
}
.ai-thumb::after {
  content: ''; position: absolute; left: 35%; top: 20%;
  width: 60px; height: 44px;
  background: linear-gradient(160deg, #8B5A3C, #5C3A24); border-radius: 3px;
  transform: rotate(-6deg); box-shadow: 0 4px 10px rgba(0,0,0,0.2);
}
.ai-tag {
  position: absolute; top: 8px; left: 8px; z-index: 2;
  background: rgba(26,17,19,0.8); backdrop-filter: blur(6px);
  color: #fff; font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 4px 8px; border-radius: 999px;
  display: inline-flex; align-items: center; gap: 4px;
}
.ai-dot { width: 5px; height: 5px; border-radius: 999px; background: var(--accent); animation: pulse 1.4s ease-in-out infinite; }
@keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.4 } }
.kv { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid var(--line-subtle); font-size: 13px; }
.kv:last-child { border-bottom: 0; }
.kk { color: var(--ink-3); font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
.kv-val { font-family: var(--font-mono); font-weight: 500; color: var(--ink); display: inline-flex; align-items: center; gap: 6px; }
.conf { width: 5px; height: 5px; border-radius: 999px; background: var(--accent); }
.ghost-cta {
  display: flex; align-items: center; justify-content: center;
  width: 100%; margin-top: 4px;
  padding: 12px; border-radius: 999px; border: 0;
  background: transparent; color: var(--ink-2);
  font-family: var(--font-sans); font-size: 14px; font-weight: 600;
  cursor: pointer;
}

/* dimensions */
.box3d { display: grid; place-items: center; margin: 8px 0 14px; }
.dim-stack { display: grid; gap: 8px; margin-bottom: 12px; }
.dim-row {
  display: flex; align-items: center; gap: 10px;
  background: var(--surface); border-radius: 999px;
  padding: 10px 14px; box-shadow: var(--shadow-xs);
  border: 1.5px solid transparent; cursor: pointer;
  transition: all 160ms;
}
.dim-row.on { border-color: var(--accent); background: #fff; box-shadow: 0 0 0 4px rgba(229,72,77,0.12); }
.axis {
  width: 22px; height: 22px; border-radius: 999px;
  background: var(--paper-2); color: var(--ink-3);
  display: grid; place-items: center;
  font-family: var(--font-mono); font-size: 10px; font-weight: 700;
}
.dim-row.on .axis { background: var(--accent); color: #fff; }
.dim-val { font-family: var(--font-mono); font-size: 16px; font-weight: 600; color: var(--ink); flex: 1; }
.dim-unit { font-family: var(--font-mono); font-size: 11px; color: var(--ink-4); }

/* weight */
.weight-face { flex: 0; display: flex; flex-direction: column; align-items: center; gap: 16px; margin-bottom: 14px; }
.weight-big { font-family: var(--font-mono); font-size: 54px; font-weight: 500; color: var(--ink); letter-spacing: -0.03em; line-height: 1; }
.weight-unit { font-size: 20px; color: var(--ink-3); margin-left: 4px; }
.emoji-row { display: flex; gap: 18px; font-size: 26px; }
.emoji-row span { opacity: 0.22; transition: all .3s; filter: grayscale(1); }
.emoji-row span.on { opacity: 1; transform: scale(1.3); filter: none; }
.weight-hint { font-family: var(--font-mono); font-size: 10px; color: var(--ink-3); letter-spacing: 0.1em; text-transform: uppercase; }

.slider-labels { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10px; color: var(--ink-3); padding: 0 4px; margin-bottom: 4px; }
.slider-track { position: relative; height: 8px; border-radius: 999px; background: var(--accent-soft); margin: 0 6px 8px; }
.slider-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--accent); border-radius: 999px; pointer-events: none; }
.slider-tick { position: absolute; top: 14px; width: 1px; height: 6px; background: var(--ink-4); opacity: 0.5; }
.slider-input {
  position: absolute; inset: 0; width: 100%; height: 100%;
  opacity: 0; cursor: pointer; z-index: 2;
  margin: 0; padding: 0;
}
.slider-thumb {
  position: absolute; top: 50%;
  transform: translate(-50%, -50%);
  width: 28px; height: 28px; border-radius: 999px;
  background: #fff;
  box-shadow: 0 4px 10px rgba(229,72,77,0.4), 0 0 0 3px var(--accent);
  pointer-events: none;
}

/* category */
.cat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; flex: 1; align-content: start; }
.cat-card {
  aspect-ratio: 1;
  border-radius: 18px;
  padding: 12px;
  background: var(--surface);
  box-shadow: var(--shadow-xs);
  display: flex; flex-direction: column; justify-content: space-between;
  position: relative; overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 160ms var(--ease-out);
}
.cat-card.on { border-color: var(--accent); background: #fff; transform: scale(1.03); box-shadow: 0 8px 20px rgba(229,72,77,0.18); }
.cat-check {
  position: absolute; top: 10px; right: 10px;
  width: 18px; height: 18px; border-radius: 999px;
  background: var(--accent); color: #fff;
  display: grid; place-items: center;
}
.cat-emoji { font-size: 28px; }
.cat-name { font-size: 13px; font-weight: 600; color: var(--ink); letter-spacing: -0.01em; }
.cat-sub { font-family: var(--font-mono); font-size: 9px; color: var(--ink-3); letter-spacing: 0.08em; text-transform: uppercase; }
</style>
