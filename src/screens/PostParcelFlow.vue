<template>
  <div class="post-flow">
    <div class="flow-header">
      <button class="icon-btn" @click="step > 1 ? step-- : router.back()">
        <ArrowLeft :size="22" color="var(--ink-2)"/>
      </button>
      <div class="progress-bar">
        <div v-for="i in 5" :key="i" class="seg" :class="{ done: i < step, active: i === step }"/>
      </div>
      <span class="step-num">{{ step }}/5</span>
    </div>

    <div class="flow-body">
      <!-- Form column -->
      <div class="form-col">
        <!-- STEP 1 -->
        <template v-if="step === 1">
          <div class="question">What are you<br/><em class="em">sending?</em></div>
          <div class="fields">
            <CField v-model="f.title"  label="Parcel name" placeholder="e.g. Birthday gift box" :error="errs.title"/>
            <CField v-model="f.sender" label="Your name"   placeholder="e.g. Amira L."          :error="errs.sender"/>
            <div class="two-col">
              <CField v-model="f.from" label="From" placeholder="Tunis"/>
              <CField v-model="f.to"   label="To"   placeholder="Paris"/>
            </div>
          </div>
          <CBtn size="lg" class="next-btn" @click="step1">Next →</CBtn>
        </template>

        <!-- STEP 2 -->
        <template v-if="step === 2">
          <div class="question">Give it<br/><em class="em">a size.</em></div>
          <div class="box3d">
            <svg viewBox="0 0 180 150" width="160" height="130">
              <defs>
                <linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE4E5"/><stop offset="1" stop-color="#F29BA0"/></linearGradient>
                <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5484D"/><stop offset="1" stop-color="#B22E33"/></linearGradient>
                <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F29BA0"/><stop offset="1" stop-color="#D03A3F"/></linearGradient>
              </defs>
              <polygon points="30,55 90,20 150,55 90,90" fill="url(#gt)"/>
              <polygon points="150,55 150,115 90,150 90,90" fill="url(#gs)"/>
              <polygon points="30,55 90,90 90,150 30,115" fill="url(#gf)"/>
              <text x="50" y="138" font-family="monospace" font-size="9" fill="#fff" font-weight="700">{{ f.dimL }}cm</text>
              <text x="118" y="138" font-family="monospace" font-size="9" fill="#fff" font-weight="700">{{ f.dimW }}cm</text>
              <text x="84" y="50" font-family="monospace" font-size="9" fill="#5C1418" font-weight="700">{{ f.dimH }}cm</text>
            </svg>
          </div>
          <div class="dim-stack">
            <div v-for="d in dimFields" :key="d.key" class="dim-row" :class="{ on: activeKey===d.key }" @click="activeKey=d.key">
              <div class="axis" :class="{ on: activeKey===d.key }">{{ d.axis }}</div>
              <input v-model="f[d.key]" type="number" class="dim-field" @focus="activeKey=d.key" :placeholder="d.ph"/>
              <span class="dim-unit">cm · {{ d.label }}</span>
            </div>
          </div>
          <CBtn size="lg" class="next-btn" @click="step++">Next →</CBtn>
        </template>

        <!-- STEP 3 -->
        <template v-if="step === 3">
          <div class="question">How<br/><em class="em">heavy?</em></div>
          <div class="weight-center">
            <div class="weight-num">{{ Number(f.weight).toFixed(1) }}<span class="wkg">kg</span></div>
            <div class="emoji-row">
              <span :class="{ on: Number(f.weight)<1 }">🪶</span>
              <span :class="{ on: Number(f.weight)>=1 && Number(f.weight)<5 }">📦</span>
              <span :class="{ on: Number(f.weight)>=5 && Number(f.weight)<12 }">🧳</span>
              <span :class="{ on: Number(f.weight)>=12 }">🏋️</span>
            </div>
            <div class="whint">{{ weightHint }}</div>
          </div>
          <div class="slider-labels"><span>0</span><span>5</span><span>10</span><span>20kg</span></div>
          <div class="slider-track">
            <div class="slider-fill" :style="{ width: (Number(f.weight)/20*100)+'%' }"/>
            <input type="range" min="0" max="20" step="0.1" v-model="f.weight" class="slider-input"/>
            <div class="slider-thumb" :style="{ left: (Number(f.weight)/20*100)+'%' }"/>
          </div>
          <CBtn size="lg" class="next-btn" @click="step++">Next →</CBtn>
        </template>

        <!-- STEP 4 -->
        <template v-if="step === 4">
          <div class="question">What<br/><em class="em">is it?</em></div>
          <div class="cat-grid">
            <div v-for="c in cats" :key="c.id" class="cat-card" :class="{ on: f.category===c.id }" @click="f.category=c.id">
              <div v-if="f.category===c.id" class="cat-check"><Check :size="10" stroke-width="3"/></div>
              <div class="cat-emoji">{{ c.emoji }}</div>
              <div class="cat-name">{{ c.name }}</div>
              <div class="cat-sub" :class="{ accent: f.category===c.id }">{{ c.fee }}</div>
            </div>
          </div>
          <CBtn size="lg" class="next-btn" @click="step++">Next →</CBtn>
        </template>

        <!-- STEP 5 -->
        <template v-if="step === 5">
          <div class="question">Almost<br/><em class="em">there.</em></div>
          <div class="summary-card">
            <div class="s-row"><span>Parcel</span><strong>{{ f.title }}</strong></div>
            <div class="s-row"><span>Route</span><strong>{{ f.from }} → {{ f.to }}</strong></div>
            <div class="s-row"><span>Dims</span><strong>{{ f.dimL }}×{{ f.dimW }}×{{ f.dimH }} cm</strong></div>
            <div class="s-row"><span>Weight</span><strong>{{ Number(f.weight).toFixed(1) }} kg</strong></div>
            <div class="s-row"><span>Category</span><strong>{{ cats.find(c=>c.id===f.category)?.name }}</strong></div>
            <div class="s-divider"/>
            <div class="s-row">
              <span>Traveler earns</span>
              <strong style="color:var(--accent);font-family:var(--font-mono);font-size:18px">{{ computedPay }} TND</strong>
            </div>
          </div>
          <CBtn size="lg" class="next-btn" @click="submit">
            Post parcel
            <template #icon><ArrowRight :size="18"/></template>
          </CBtn>
        </template>
      </div>

      <!-- Desktop live preview -->
      <div class="preview-col desktop-only">
        <div class="preview-label">Live preview</div>
        <div class="preview-card-wrap">
          <div class="p-card">
            <div class="p-thumb" :style="{ background: 'linear-gradient(135deg,#E3F4EA,#2FB567)' }">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#1F6B3E" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
              </svg>
            </div>
            <div class="p-info">
              <div class="p-sender">
                <div class="p-avatar">{{ f.sender ? f.sender.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase() : 'YOU' }}</div>
                <div class="p-sname">{{ f.sender || 'Your name' }}</div>
              </div>
              <div class="p-title">{{ f.title || 'Parcel name' }}</div>
              <div class="p-tags">
                <span class="ptag">{{ Number(f.weight).toFixed(1) }} kg</span>
                <span class="ptag">{{ f.dimL }}×{{ f.dimW }}×{{ f.dimH }} cm</span>
                <span class="ptag accent">{{ cats.find(c=>c.id===f.category)?.name }}</span>
              </div>
              <div class="p-footer">
                <div>
                  <div class="p-earn-label">Traveler earns</div>
                  <div class="p-earn-val">{{ computedPay }} <span class="p-earn-unit">TND</span></div>
                </div>
                <span class="p-route-chip">{{ f.from || '?' }} → {{ f.to || '?' }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="preview-tip">This is how travelers will see your parcel in the swipe deck.</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, Check } from 'lucide-vue-next'
import { useParcelStore } from '../stores/parcels'
import CBtn   from '../components/CBtn.vue'
import CField from '../components/CField.vue'

const router  = useRouter()
const parcels = useParcelStore()

const step      = ref(1)
const activeKey = ref('dimL')

const f = reactive({ title: '', sender: '', from: 'Tunis', to: 'Paris', dimL: '30', dimW: '22', dimH: '12', weight: '1.8', category: 'gift' })
const errs = reactive({ title: '', sender: '' })

const dimFields = [
  { key: 'dimL', axis: 'L', label: 'length', ph: '30' },
  { key: 'dimW', axis: 'W', label: 'width',  ph: '22' },
  { key: 'dimH', axis: 'H', label: 'height', ph: '12' },
]
const cats = [
  { id: 'gift',        emoji: '🎁', name: 'Gift',        fee: '+0 TND' },
  { id: 'docs',        emoji: '📄', name: 'Documents',   fee: 'Fast lane' },
  { id: 'fragile',     emoji: '🫖', name: 'Fragile',     fee: '+8 TND' },
  { id: 'food',        emoji: '🍯', name: 'Food',        fee: '< 48h' },
  { id: 'electronics', emoji: '📱', name: 'Electronics', fee: '+5 TND' },
  { id: 'clothing',    emoji: '👗', name: 'Clothing',    fee: '+0 TND' },
]

const computedPay = computed(() => {
  const base = Math.round(20 + Number(f.weight) * 5 + Number(f.dimL) * 0.3)
  const bonus = f.category === 'fragile' ? 8 : f.category === 'electronics' ? 5 : 0
  return base + bonus
})
const weightHint = computed(() => {
  const v = Number(f.weight)
  if (v < 1) return 'Light as a feather'
  if (v < 3) return 'About a bag of sugar'
  if (v < 7) return 'Like a small carry-on'
  if (v < 12) return 'Getting heavy'
  return "That's a workout"
})

function step1() {
  errs.title  = f.title.trim()  ? '' : 'Required'
  errs.sender = f.sender.trim() ? '' : 'Required'
  if (!errs.title && !errs.sender) step.value++
}
function submit() {
  parcels.addParcel({
    title: f.title, sender: f.sender,
    senderInit: f.sender.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),
    weight: Number(f.weight), dims: `${f.dimL}×${f.dimW}×${f.dimH} cm`,
    w: Number(f.dimL)*4, h: Number(f.dimH)*4,
    pay: computedPay.value, tags: [cats.find(c=>c.id===f.category)?.name ?? 'Gift'],
    category: f.category, route: 'TUN-CDG',
    thumb: 'linear-gradient(135deg,#E3F4EA,#2FB567)', iconColor: '#1F6B3E',
  })
  router.push('/match')
}
</script>

<style scoped>
.post-flow { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }
.desktop-only { display: none; }

.flow-header { display: flex; align-items: center; gap: 12px; padding: 14px 20px 10px; border-bottom: 1px solid var(--line-subtle); flex-shrink: 0; }
.progress-bar { flex: 1; display: flex; gap: 4px; }
.seg { flex: 1; height: 3px; border-radius: 999px; background: var(--line); }
.seg.done   { background: var(--accent); }
.seg.active { background: var(--accent); box-shadow: 0 0 8px rgba(229,72,77,0.5); }
.step-num { font-family: var(--font-mono); font-size: 11px; color: var(--ink-3); white-space: nowrap; }

.flow-body { flex: 1; overflow-y: auto; display: flex; gap: 24px; padding: 16px 20px 40px; }
.form-col  { flex: 1; display: flex; flex-direction: column; gap: 20px; min-width: 0; }
.next-btn  { margin-top: auto; width: 100%; }

.question { font-family: var(--font-display); font-size: 38px; font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; color: var(--ink); }
.em { color: var(--accent); font-style: normal; }

.fields  { display: grid; gap: 12px; }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

/* Box 3D */
.box3d { display: grid; place-items: center; }
.dim-stack { display: grid; gap: 8px; }
.dim-row { display: flex; align-items: center; gap: 10px; background: var(--surface); border-radius: 999px; padding: 10px 14px; box-shadow: var(--shadow-xs); border: 1.5px solid transparent; cursor: pointer; transition: all 140ms; }
.dim-row.on { border-color: var(--accent); box-shadow: 0 0 0 4px rgba(229,72,77,0.12); }
.axis { width: 22px; height: 22px; border-radius: 999px; background: var(--paper-2); color: var(--ink-3); display: grid; place-items: center; font-family: var(--font-mono); font-size: 10px; font-weight: 700; flex-shrink: 0; }
.axis.on { background: var(--accent); color: #fff; }
.dim-field { flex: 1; border: none; background: transparent; font-family: var(--font-mono); font-size: 18px; font-weight: 600; color: var(--ink); outline: none; }
.dim-unit  { font-family: var(--font-mono); font-size: 11px; color: var(--ink-3); white-space: nowrap; }

/* Weight */
.weight-center { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.weight-num { font-family: var(--font-mono); font-size: 56px; font-weight: 500; color: var(--ink); letter-spacing: -0.03em; line-height: 1; }
.wkg { font-size: 22px; color: var(--ink-3); margin-left: 4px; }
.emoji-row { display: flex; gap: 16px; font-size: 28px; }
.emoji-row span { opacity: 0.2; transition: all .3s; filter: grayscale(1); }
.emoji-row span.on { opacity: 1; transform: scale(1.3); filter: none; }
.whint { font-family: var(--font-mono); font-size: 10px; color: var(--ink-3); letter-spacing: 0.1em; text-transform: uppercase; }

.slider-labels { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10px; color: var(--ink-3); padding: 0 4px; }
.slider-track { position: relative; height: 8px; border-radius: 999px; background: var(--accent-soft); margin: 0 6px; }
.slider-fill  { position: absolute; left: 0; top: 0; bottom: 0; background: var(--accent); border-radius: 999px; pointer-events: none; }
.slider-input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; z-index: 2; margin: 0; padding: 0; }
.slider-thumb { position: absolute; top: 50%; transform: translate(-50%,-50%); width: 28px; height: 28px; border-radius: 999px; background: #fff; box-shadow: 0 4px 10px rgba(229,72,77,0.4), 0 0 0 3px var(--accent); pointer-events: none; }

/* Category */
.cat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.cat-card { padding: 14px; border-radius: 16px; background: var(--surface); box-shadow: var(--shadow-xs); border: 2px solid transparent; cursor: pointer; transition: all 140ms var(--ease-out); position: relative; }
.cat-card.on { border-color: var(--accent); transform: scale(1.03); box-shadow: 0 8px 20px rgba(229,72,77,0.18); }
.cat-check { position: absolute; top: 8px; right: 8px; width: 18px; height: 18px; border-radius: 999px; background: var(--accent); color: #fff; display: grid; place-items: center; }
.cat-emoji { font-size: 26px; margin-bottom: 6px; }
.cat-name  { font-size: 12px; font-weight: 700; color: var(--ink); }
.cat-sub   { font-family: var(--font-mono); font-size: 9px; color: var(--ink-3); letter-spacing: 0.08em; text-transform: uppercase; }
.cat-sub.accent { color: var(--accent); }

/* Summary */
.summary-card { background: var(--surface); border-radius: 18px; padding: 18px; box-shadow: var(--shadow-sm); display: grid; gap: 0; }
.s-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid var(--line-subtle); font-size: 13px; color: var(--ink-3); }
.s-row:last-child { border-bottom: 0; }
.s-row strong { color: var(--ink); }
.s-divider { height: 0; border-bottom: 2px solid var(--line-subtle); margin: 4px 0; }

/* Preview panel */
.preview-col { width: 300px; flex-shrink: 0; display: flex; flex-direction: column; gap: 14px; }
.preview-label { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); }
.preview-card-wrap { background: var(--surface); border-radius: 20px; overflow: hidden; box-shadow: var(--shadow-md); }
.p-thumb { height: 140px; display: flex; align-items: center; justify-content: center; }
.p-info { padding: 14px; display: grid; gap: 8px; }
.p-sender { display: flex; align-items: center; gap: 8px; }
.p-avatar { width: 28px; height: 28px; border-radius: 999px; background: linear-gradient(135deg,#FBDCDE,#F29BA0); color: #5C1418; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; }
.p-sname  { font-size: 12px; color: var(--ink-3); }
.p-title  { font-family: var(--font-display); font-size: 20px; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; color: var(--ink); line-height: 1; }
.p-tags   { display: flex; flex-wrap: wrap; gap: 4px; }
.ptag { font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 999px; background: var(--paper-2); color: var(--ink-2); }
.ptag.accent { background: var(--accent-soft); color: var(--accent-ink); }
.p-footer { display: flex; align-items: baseline; justify-content: space-between; }
.p-earn-label { font-size: 9px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-3); }
.p-earn-val { font-family: var(--font-mono); font-size: 22px; font-weight: 500; color: var(--ink); }
.p-earn-unit { font-size: 12px; color: var(--ink-3); }
.p-route-chip { font-size: 11px; font-weight: 600; padding: 5px 10px; border-radius: 999px; background: var(--transit-soft); color: var(--transit); }
.preview-tip { font-size: 12px; color: var(--ink-3); line-height: 1.55; }

@media (min-width: 768px) {
  .desktop-only { display: flex; flex-direction: column; }
  .flow-header { padding: 20px 32px 16px; }
  .flow-body { padding: 24px 32px 32px; overflow-y: auto; }
  .question { font-size: 44px; }
}
</style>
