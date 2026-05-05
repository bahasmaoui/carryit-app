<template>
  <div class="trip-setup">
    <div class="ts-header">
      <button class="icon-btn" @click="router.back()">
        <ArrowLeft :size="22" color="var(--ink-2)"/>
      </button>
      <div class="ts-title">
        <div class="ts-eyebrow">New trip</div>
        <div class="ts-heading">Where are you going?</div>
      </div>
    </div>

    <div class="ts-body">
      <div class="form-col">
        <!-- Route -->
        <div class="card">
          <div class="eyebrow">Route</div>
          <CField v-model="form.from" label="From" placeholder="Tunis" :error="errors.from">
            <template #prefix><div class="dot accent"/></template>
          </CField>
          <div class="route-sep">
            <div style="width:1px;height:14px;background:var(--line-strong);margin-left:7px"/>
            <span class="sep-text">Direct route</span>
          </div>
          <CField v-model="form.to" label="To" placeholder="Paris" :error="errors.to">
            <template #prefix><div class="dot square"/></template>
          </CField>
        </div>

        <!-- Departure -->
        <div class="card">
          <div class="eyebrow">Departure</div>
          <CField v-model="form.date" label="Date" placeholder="e.g. Fri, Apr 24" :error="errors.date">
            <template #prefix><Calendar :size="16" color="var(--ink-3)"/></template>
          </CField>
        </div>

        <!-- Space -->
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <div class="eyebrow" style="margin-bottom:0">Space you're offering</div>
            <CChip variant="accent" dot>Optional</CChip>
          </div>
          <CField v-model="form.maxWeight" label="Max weight" placeholder="8">
            <template #suffix><span class="mono-unit">kg</span></template>
          </CField>
          <div class="dim-label">Max dimensions</div>
          <div class="dim-row">
            <div v-for="d in ['L','W','H']" :key="d" class="dim-input">
              <div class="dim-key">{{ d }}</div>
              <input v-model="form['dim'+d]" type="number" class="dim-field" :placeholder="d==='L'?'40':d==='W'?'30':'20'"/>
              <div class="dim-key">cm</div>
            </div>
          </div>
        </div>

        <CBtn size="lg" style="width:100%" @click="submit">
          Find parcels on this route
        </CBtn>
      </div>

      <!-- Desktop preview panel -->
      <div class="preview-col desktop-only">
        <div class="preview-card">
          <div class="preview-label">Trip preview</div>
          <div class="preview-route">
            <div class="pr-city">{{ form.from || 'From' }}</div>
            <div class="pr-arrow">→</div>
            <div class="pr-city">{{ form.to || 'To' }}</div>
          </div>
          <div class="preview-date">{{ form.date || 'Date not set' }}</div>
          <div class="preview-stats">
            <div class="ps-item"><div class="ps-val">{{ form.maxWeight || '—' }}<span class="ps-unit">kg</span></div><div class="ps-label">Max weight</div></div>
            <div class="ps-item"><div class="ps-val">{{ form.dimL || '—' }}<span class="ps-unit">cm</span></div><div class="ps-label">Length</div></div>
            <div class="ps-item"><div class="ps-val">{{ form.dimH || '—' }}<span class="ps-unit">cm</span></div><div class="ps-label">Height</div></div>
          </div>
        </div>
        <div class="preview-tip">
          <span>💡</span>
          Larger space = more parcel matches and higher payouts.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Calendar } from 'lucide-vue-next'
import { useTripStore } from '../stores/trip'
import CBtn   from '../components/CBtn.vue'
import CField from '../components/CField.vue'
import CChip  from '../components/CChip.vue'

const router    = useRouter()
const tripStore = useTripStore()

const form   = reactive({ from: tripStore.current?.from ?? 'Tunis', to: tripStore.current?.to ?? 'Paris', date: tripStore.current?.date ?? 'Fri, Apr 24', maxWeight: String(tripStore.current?.maxWeight ?? 8), dimL: String(tripStore.current?.maxW ?? 40), dimW: '30', dimH: String(tripStore.current?.maxH ?? 20) })
const errors = reactive({ from: '', to: '', date: '' })

function validate() {
  errors.from = form.from.trim() ? '' : 'Required'
  errors.to   = form.to.trim()   ? '' : 'Required'
  errors.date = form.date.trim() ? '' : 'Required'
  return !errors.from && !errors.to && !errors.date
}
function submit() {
  if (!validate()) return
  tripStore.createTrip({ from: form.from.trim(), to: form.to.trim(), date: form.date.trim(), maxWeight: Number(form.maxWeight)||8, dimL: Number(form.dimL)||40, dimH: Number(form.dimH)||20 })
  router.push('/match')
}
</script>

<style scoped>
.trip-setup { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }
.desktop-only { display: none; }

.ts-header { display: flex; align-items: center; gap: 14px; padding: 16px 20px 8px; border-bottom: 1px solid var(--line-subtle); flex-shrink: 0; }
.ts-eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); }
.ts-heading  { font-size: 17px; font-weight: 700; color: var(--ink); }

.ts-body { flex: 1; overflow-y: auto; display: flex; gap: 24px; padding: 16px 20px 80px; }
.form-col { flex: 1; display: flex; flex-direction: column; gap: 14px; }

.card { background: var(--surface); border-radius: 18px; padding: 18px; box-shadow: var(--shadow-sm); display: grid; gap: 10px; }
.eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 2px; }
.dot { width: 8px; height: 8px; border-radius: 999px; }
.dot.accent { background: var(--accent); }
.dot.square { background: var(--ink); border-radius: 2px; }
.route-sep { display: flex; align-items: center; gap: 8px; padding: 0 4px; }
.sep-text  { font-size: 11px; color: var(--ink-4); }
.dim-label { font-size: 12px; font-weight: 600; color: var(--ink-2); }
.dim-row   { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
.dim-input { display: flex; align-items: center; gap: 4px; background: var(--paper-2); border-radius: 10px; padding: 10px; }
.dim-key   { font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); }
.dim-field { flex: 1; width: 0; border: none; background: transparent; font-family: var(--font-mono); font-size: 16px; font-weight: 500; color: var(--ink); outline: none; text-align: center; }
.mono-unit { font-family: var(--font-mono); font-size: 12px; color: var(--ink-3); }

/* Preview panel */
.preview-col { width: 280px; flex-shrink: 0; display: flex; flex-direction: column; gap: 12px; }
.preview-card { background: var(--ink); border-radius: 20px; padding: 20px; color: #fff; }
.preview-label { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 12px; }
.preview-route { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.pr-city { font-family: var(--font-display); font-size: 22px; font-weight: 800; text-transform: uppercase; color: #fff; letter-spacing: -0.02em; }
.pr-arrow { font-size: 18px; color: var(--accent); }
.preview-date { font-size: 13px; color: rgba(255,255,255,0.5); margin-bottom: 16px; }
.preview-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.1); }
.ps-val { font-family: var(--font-mono); font-size: 18px; font-weight: 500; color: #fff; }
.ps-unit { font-size: 10px; color: rgba(255,255,255,0.4); margin-left: 2px; }
.ps-label { font-size: 9px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-top: 2px; }
.preview-tip { background: var(--warning-soft); border-radius: 12px; padding: 12px; font-size: 12px; color: var(--warning); display: flex; gap: 8px; align-items: flex-start; line-height: 1.5; }

@media (min-width: 768px) {
  .desktop-only { display: flex; flex-direction: column; }
  .ts-header { padding: 28px 32px 20px; }
  .ts-heading { font-size: 22px; }
  .ts-body { padding: 28px 32px; }
}
</style>
