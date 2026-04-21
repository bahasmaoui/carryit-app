<template>
  <div class="trip-setup">
    <TopBar subtitle="New trip" title="What are you carrying for?">
      <template #leading>
        <button class="icon-btn" @click="emit('back')"><ArrowLeft :size="22" color="var(--ink-2)"/></button>
      </template>
    </TopBar>

    <div class="trip-scroll">
      <!-- Route card -->
      <div class="card">
        <div class="eyebrow">Route</div>
        <div style="display:grid;gap:10px">
          <CField v-model="from">
            <template #prefix>
              <div style="width:8px;height:8px;border-radius:999px;background:var(--accent)"/>
            </template>
          </CField>
          <div class="route-sep">
            <div style="width:1px;height:16px;background:var(--line-strong);margin-left:8px"/>
            <div style="font-size:11px;color:var(--ink-3);font-weight:500">1 486 km</div>
          </div>
          <CField v-model="to">
            <template #prefix>
              <div style="width:8px;height:8px;border-radius:2px;background:var(--ink)"/>
            </template>
          </CField>
        </div>
      </div>

      <!-- Departure card -->
      <div class="card">
        <div class="eyebrow">Departure</div>
        <CField v-model="date">
          <template #prefix><Calendar :size="18" color="var(--ink-3)"/></template>
        </CField>
      </div>

      <!-- Space card -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
          <div class="eyebrow" style="margin-bottom:0">Space you're offering</div>
          <CChip variant="accent" dot>Optional</CChip>
        </div>
        <CField v-model="weight" label="Max weight">
          <template #suffix>
            <span style="font-family:var(--font-mono);font-size:13px;color:var(--ink-3)">kg</span>
          </template>
        </CField>
        <div style="margin-top:12px;font-size:12px;font-weight:600;color:var(--ink-2);margin-bottom:6px">Max dimensions</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
          <div v-for="k in ['L','W','H']" :key="k" class="dim-box">
            <div class="dim-label">{{ k }}</div>
            <div class="dim-val">{{ dims[k] }}<span class="dim-unit">cm</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="trip-footer">
      <CBtn size="lg" style="width:100%" @click="emit('next')">Find parcels on this route</CBtn>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ArrowLeft, Calendar } from 'lucide-vue-next'
import TopBar from '../components/TopBar.vue'
import CBtn from '../components/CBtn.vue'
import CField from '../components/CField.vue'
import CChip from '../components/CChip.vue'

const emit = defineEmits(['next', 'back'])

const from   = ref('Tunis')
const to     = ref('Paris')
const date   = ref('Fri, Apr 24')
const weight = ref('8')
const dims   = reactive({ L: 40, W: 30, H: 20 })
</script>

<style scoped>
.trip-setup { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.trip-scroll { flex: 1; overflow-y: auto; padding: 4px 20px 20px; display: grid; gap: 18px; }
.trip-footer { padding: 12px 20px 20px; background: var(--paper); border-top: 1px solid var(--line-subtle); }

.card {
  background: var(--surface);
  border-radius: 18px;
  padding: 18px;
  box-shadow: var(--shadow-sm);
}
.eyebrow {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-3);
  margin-bottom: 12px;
}
.route-sep { display: flex; align-items: center; gap: 8px; padding: 0 4px; }
.dim-box { padding: 10px 12px; background: var(--paper-2); border-radius: 10px; }
.dim-label { font-size: 10px; font-weight: 600; letter-spacing: 0.14em; color: var(--ink-3); }
.dim-val { font-family: var(--font-mono); font-size: 18px; font-weight: 500; color: var(--ink); }
.dim-unit { font-size: 11px; color: var(--ink-3); margin-left: 3px; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }
</style>
