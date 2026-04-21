<template>
  <div style="flex:1;display:flex;flex-direction:column">
    <!-- photo area -->
    <div class="card-photo" :style="{ background: parcel.thumb }">
      <svg width="88" height="88" viewBox="0 0 24 24" fill="none" :stroke="parcel.iconColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
      </svg>
    </div>
    <!-- info -->
    <div class="card-info">
      <div class="card-sender">
        <div class="sender-avatar">{{ parcel.senderInit }}</div>
        <div class="sender-name">{{ parcel.sender }} · <span style="font-family:var(--font-mono)">★ 4.8</span></div>
      </div>
      <div class="card-title">{{ parcel.title }}</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <CChip>{{ parcel.weight }}</CChip>
        <CChip>{{ parcel.dims }}</CChip>
        <CChip v-for="t in parcel.tags" :key="t" variant="accent">{{ t }}</CChip>
      </div>
      <div class="card-footer">
        <div>
          <div class="earn-label">You earn</div>
          <div class="earn-amount">{{ parcel.pay }} <span class="earn-unit">TND</span></div>
        </div>
        <CChip variant="transit" dot>Tun → Cdg</CChip>
      </div>
    </div>
  </div>
</template>

<script setup>
import CChip from './CChip.vue'
defineProps({ parcel: Object })
</script>

<style scoped>
.card-photo {
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.card-info {
  padding: 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.card-sender { display: flex; gap: 10px; align-items: center; }
.sender-avatar {
  width: 32px; height: 32px;
  border-radius: 999px;
  background: linear-gradient(135deg, #FBDCDE, #F29BA0);
  color: #5C1418;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
}
.sender-name { font-size: 12px; color: var(--ink-3); font-weight: 500; }
.card-title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  line-height: 1.0;
  color: var(--ink);
}
.card-footer {
  margin-top: auto;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.earn-label {
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--ink-3);
}
.earn-amount {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 500;
  color: var(--ink);
}
.earn-unit { font-size: 14px; color: var(--ink-3); }
</style>
