<template>
  <div class="trip-setup">
    <TopBar subtitle="New trip" title="Where are you going?">
      <template #leading>
        <button class="icon-btn" @click="router.back()">
          <ArrowLeft :size="22" color="var(--ink-2)"/>
        </button>
      </template>
    </TopBar>

    <div class="scroll">
      <!-- route -->
      <div class="card">
        <div class="eyebrow">Route</div>
        <CField v-model="form.from" label="From" placeholder="Tunis" :error="errors.from">
          <template #prefix>
            <div class="dot accent"/>
          </template>
        </CField>
        <div class="route-sep">
          <div style="width:1px;height:14px;background:var(--line-strong);margin-left:7px"/>
          <span class="sep-text">Direct route</span>
        </div>
        <CField v-model="form.to" label="To" placeholder="Paris" :error="errors.to">
          <template #prefix>
            <div class="dot square"/>
          </template>
        </CField>
      </div>

      <!-- departure -->
      <div class="card">
        <div class="eyebrow">Departure</div>
        <CField v-model="form.date" label="Date" placeholder="e.g. Fri, Apr 24" :error="errors.date">
          <template #prefix><Calendar :size="16" color="var(--ink-3)"/></template>
        </CField>
      </div>

      <!-- space -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <div class="eyebrow" style="margin-bottom:0">Space you're offering</div>
          <CChip variant="accent" dot>Optional</CChip>
        </div>
        <CField v-model="form.maxWeight" label="Max weight (kg)" placeholder="8">
          <template #suffix>
            <span class="mono-unit">kg</span>
          </template>
        </CField>
        <div class="dim-label">Max dimensions</div>
        <div class="dim-row">
          <div v-for="d in ['L','W','H']" :key="d" class="dim-input">
            <div class="dim-key">{{ d }}</div>
            <input
              v-model="form['dim'+d]"
              type="number"
              class="dim-field"
              :placeholder="d === 'L' ? '40' : d === 'W' ? '30' : '20'"
            />
            <div class="dim-key">cm</div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <CBtn size="lg" style="width:100%" @click="submit">
        Find parcels on this route
      </CBtn>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Calendar } from 'lucide-vue-next'
import { useTripStore } from '../stores/trip'
import TopBar from '../components/TopBar.vue'
import CBtn   from '../components/CBtn.vue'
import CField from '../components/CField.vue'
import CChip  from '../components/CChip.vue'

const router = useRouter()
const tripStore = useTripStore()

const form = reactive({
  from: tripStore.current?.from ?? 'Tunis',
  to:   tripStore.current?.to   ?? 'Paris',
  date: tripStore.current?.date ?? 'Fri, Apr 24',
  maxWeight: String(tripStore.current?.maxWeight ?? 8),
  dimL: String(tripStore.current?.maxW ?? 40),
  dimW: '30',
  dimH: String(tripStore.current?.maxH ?? 20),
})
const errors = reactive({ from: '', to: '', date: '' })

function validate() {
  errors.from = form.from.trim() ? '' : 'Required'
  errors.to   = form.to.trim()   ? '' : 'Required'
  errors.date = form.date.trim() ? '' : 'Required'
  return !errors.from && !errors.to && !errors.date
}

function submit() {
  if (!validate()) return
  tripStore.createTrip({
    from:      form.from.trim(),
    to:        form.to.trim(),
    date:      form.date.trim(),
    maxWeight: Number(form.maxWeight) || 8,
    dimL:      Number(form.dimL) || 40,
    dimH:      Number(form.dimH) || 20,
  })
  router.push('/match')
}
</script>

<style scoped>
.trip-setup { flex:1; display:flex; flex-direction:column; overflow:hidden; }
.scroll { flex:1; overflow-y:auto; padding:4px 20px 20px; display:grid; gap:14px; align-content:start; }
.footer { padding:12px 20px 20px; border-top:1px solid var(--line-subtle); }
.icon-btn { background:none; border:none; cursor:pointer; display:flex; padding:0; }

.card { background:var(--surface); border-radius:18px; padding:18px; box-shadow:var(--shadow-sm); display:grid; gap:10px; }
.eyebrow { font-size:10px; font-weight:700; letter-spacing:0.14em; text-transform:uppercase; color:var(--ink-3); margin-bottom:2px; }
.dot { width:8px; height:8px; border-radius:999px; }
.dot.accent { background:var(--accent); }
.dot.square { background:var(--ink); border-radius:2px; }
.route-sep { display:flex; align-items:center; gap:8px; padding:0 4px; }
.sep-text { font-size:11px; color:var(--ink-4); }

.dim-label { font-size:12px; font-weight:600; color:var(--ink-2); }
.dim-row { display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; }
.dim-input { display:flex; align-items:center; gap:4px; background:var(--paper-2); border-radius:10px; padding:10px 10px; }
.dim-key { font-size:10px; font-weight:700; letter-spacing:0.1em; text-transform:uppercase; color:var(--ink-3); }
.dim-field { flex:1; width:0; border:none; background:transparent; font-family:var(--font-mono); font-size:16px; font-weight:500; color:var(--ink); outline:none; text-align:center; }

.mono-unit { font-family:var(--font-mono); font-size:12px; color:var(--ink-3); }
</style>
