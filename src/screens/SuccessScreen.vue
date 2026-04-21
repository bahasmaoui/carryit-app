<template>
  <div class="success-screen">
    <div class="success-body">
      <div class="success-anim">
        <div class="circle-bg">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="30" stroke="var(--success)" stroke-width="2.5" stroke-dasharray="188" :stroke-dashoffset="dashOffset" class="circle-stroke"/>
            <polyline class="check-stroke" points="20,33 28,41 44,25" stroke="var(--success)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"
              :stroke-dasharray="checkLen" :stroke-dashoffset="checkOffset"/>
          </svg>
        </div>
        <div class="confetti">
          <span v-for="i in 12" :key="i" class="dot" :style="dotStyle(i)"/>
        </div>
      </div>

      <div class="success-title">Paid out!</div>
      <div class="success-sub">
        Your earnings have been added to your balance. Great trip!
      </div>

      <div class="success-amount">
        +<span class="sa-num">{{ lastAmount }}</span>
        <span class="sa-curr">TND</span>
      </div>
      <div class="success-total">
        Total balance: <span style="color:var(--ink);font-weight:700">{{ user.earnings.toLocaleString() }} TND</span>
      </div>
    </div>

    <div class="success-footer">
      <CBtn size="lg" style="width:100%" @click="router.push('/match')">
        Find more parcels
      </CBtn>
      <CBtn variant="ghost" style="width:100%" @click="router.push('/profile')">
        View profile
      </CBtn>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useTripStore } from '../stores/trip'
import CBtn from '../components/CBtn.vue'

const router = useRouter()
const user   = useUserStore()
const trip   = useTripStore()

const dashOffset  = ref(188)
const checkLen    = ref(36)
const checkOffset = ref(36)
const lastAmount  = ref(0)

onMounted(() => {
  lastAmount.value = user.trips > 0 ? Math.round(user.earnings / user.trips) : 0
  setTimeout(() => { dashOffset.value = 0 }, 200)
  setTimeout(() => { checkOffset.value = 0 }, 600)
})

function dotStyle(i) {
  const angle = (i / 12) * 360
  const d = 60 + Math.random() * 40
  return {
    position: 'absolute',
    left: `calc(50% + ${Math.cos(angle * Math.PI/180) * d}px)`,
    top:  `calc(50% + ${Math.sin(angle * Math.PI/180) * d}px)`,
    width: '8px', height: '8px',
    borderRadius: '999px',
    background: ['var(--accent)', 'var(--success)', 'var(--transit)', 'var(--info)'][i % 4],
    animation: `pop 0.5s ${0.4 + i * 0.04}s both`,
  }
}
</script>

<style scoped>
.success-screen { flex:1;display:flex;flex-direction:column;padding:20px; }
.success-body { flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px; }
.success-footer { display:grid;gap:8px;padding-top:16px; }

.success-anim { position:relative;width:140px;height:140px;display:flex;align-items:center;justify-content:center; }
.circle-bg { position:relative;z-index:1; }
.circle-stroke { transition:stroke-dashoffset 0.7s var(--ease-out);transform:rotate(-90deg);transform-origin:center; }
.check-stroke { transition:stroke-dashoffset 0.4s 0.5s var(--ease-out); }
.confetti { position:absolute;inset:0;pointer-events:none; }
.dot { transform:scale(0);opacity:0; }
@keyframes pop {
  0%   { transform:scale(0);opacity:0; }
  60%  { transform:scale(1.3);opacity:1; }
  100% { transform:scale(1);opacity:0.7; }
}

.success-title { font-family:var(--font-display);font-size:48px;font-weight:800;letter-spacing:-0.03em;text-transform:uppercase;color:var(--ink); }
.success-sub { font-size:14px;color:var(--ink-3);text-align:center;line-height:1.55;max-width:260px; }
.success-amount { font-family:var(--font-mono);font-size:44px;font-weight:500;color:var(--success);letter-spacing:-0.03em; }
.sa-num { }
.sa-curr { font-size:20px;color:var(--ink-3);margin-left:4px; }
.success-total { font-size:13px;color:var(--ink-3); }
</style>
