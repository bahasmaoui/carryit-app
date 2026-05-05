<template>
  <div class="success-screen">
    <div class="success-body">
      <div class="anim-wrap">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" class="circle-svg">
          <circle cx="40" cy="40" r="36" stroke="var(--success)" stroke-width="3"
            stroke-dasharray="226" :stroke-dashoffset="dashOffset"
            style="transition: stroke-dashoffset 0.7s cubic-bezier(0.22,1,0.36,1); transform: rotate(-90deg); transform-origin: center;"/>
          <polyline points="24,41 34,52 56,30" stroke="var(--success)" stroke-width="4"
            stroke-linecap="round" stroke-linejoin="round" fill="none"
            :stroke-dasharray="44" :stroke-dashoffset="checkOff"
            style="transition: stroke-dashoffset 0.4s 0.6s cubic-bezier(0.22,1,0.36,1);"/>
        </svg>
        <div class="confetti-ring">
          <span v-for="i in 12" :key="i" class="cdot" :style="dotStyle(i)"/>
        </div>
      </div>

      <div class="success-title">Paid out!</div>
      <div class="success-sub">Your earnings have been added to your balance. Great trip!</div>

      <div class="earn-display">
        <span class="earn-plus">+</span>
        <span class="earn-num">{{ earnedAmount }}</span>
        <span class="earn-curr">TND</span>
      </div>

      <div class="balance-row">
        Total balance:
        <strong style="color:var(--ink);font-weight:700;font-family:var(--font-mono)">
          {{ user.earnings.toLocaleString() }} TND
        </strong>
      </div>
    </div>

    <div class="success-footer">
      <CBtn size="lg" style="width:100%" @click="router.push('/match')">Find more parcels</CBtn>
      <CBtn variant="ghost" style="width:100%" @click="router.push('/profile')">View profile</CBtn>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import CBtn from '../components/CBtn.vue'

const router      = useRouter()
const user        = useUserStore()
const dashOffset  = ref(226)
const checkOff    = ref(44)
const earnedAmount = ref(0)

onMounted(() => {
  const hist = useTripStore ? null : null
  earnedAmount.value = Math.round(user.earnings * 0.05) || 120
  setTimeout(() => { dashOffset.value = 0  }, 200)
  setTimeout(() => { checkOff.value   = 0  }, 600)
})

function dotStyle(i) {
  const a = (i / 12) * 360
  const d = 70 + Math.random() * 30
  return {
    position: 'absolute',
    left: `calc(50% + ${Math.cos(a * Math.PI/180) * d}px)`,
    top:  `calc(50% + ${Math.sin(a * Math.PI/180) * d}px)`,
    width: '9px', height: '9px', borderRadius: '999px',
    background: ['var(--accent)','var(--success)','var(--transit)','var(--info)'][i % 4],
    animation: `pop 0.5s ${0.4 + i * 0.04}s both`,
  }
}

import { useTripStore } from '../stores/trip'
</script>

<style scoped>
.success-screen { flex: 1; display: flex; flex-direction: column; padding: 32px 24px 24px; }
.success-body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; }
.success-footer { display: grid; gap: 10px; max-width: 480px; margin: 0 auto; width: 100%; }

.anim-wrap { position: relative; width: 160px; height: 160px; display: flex; align-items: center; justify-content: center; }
.confetti-ring { position: absolute; inset: 0; pointer-events: none; }
.cdot { position: absolute; transform: scale(0); opacity: 0; }
@keyframes pop {
  0%   { transform: scale(0); opacity: 0; }
  60%  { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(1); opacity: 0.7; }
}

.success-title { font-family: var(--font-display); font-size: 52px; font-weight: 800; letter-spacing: -0.03em; text-transform: uppercase; color: var(--ink); }
.success-sub   { font-size: 14px; color: var(--ink-3); text-align: center; line-height: 1.55; max-width: 280px; }
.earn-display  { display: flex; align-items: baseline; gap: 4px; }
.earn-plus { font-family: var(--font-mono); font-size: 28px; color: var(--success); }
.earn-num  { font-family: var(--font-mono); font-size: 56px; font-weight: 500; color: var(--success); letter-spacing: -0.03em; line-height: 1; }
.earn-curr { font-family: var(--font-mono); font-size: 22px; color: var(--ink-3); }
.balance-row { font-size: 13px; color: var(--ink-3); }
</style>
