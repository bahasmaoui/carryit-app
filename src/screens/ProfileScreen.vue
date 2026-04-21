<template>
  <div class="profile-screen">
    <TopBar subtitle="You" :title="user.name">
      <template #trailing>
        <button class="icon-btn" @click="editing = !editing">
          <component :is="editing ? Check : Settings" :size="22" color="var(--ink-2)"/>
        </button>
      </template>
    </TopBar>

    <div class="scroll">
      <!-- hero -->
      <div class="hero">
        <div class="hero-glow"/>
        <div class="hero-avatar">{{ user.initials }}</div>
        <div class="hero-info">
          <template v-if="editing">
            <input v-model="editName" class="name-input" placeholder="Your name"/>
          </template>
          <template v-else>
            <div class="hero-name">{{ user.name }}</div>
          </template>
          <div class="hero-meta">Since {{ user.joinedAt }} · {{ user.city }}</div>
        </div>
        <div class="hero-stats">
          <div class="hstat">
            <div class="hstat-val">{{ user.trips }}</div>
            <div class="hstat-label">Trips</div>
          </div>
          <div class="hstat">
            <div class="hstat-val">{{ user.rating }}</div>
            <div class="hstat-label">Rating</div>
          </div>
          <div class="hstat">
            <div class="hstat-val accent">{{ user.earnings.toLocaleString() }}</div>
            <div class="hstat-label">TND earned</div>
          </div>
        </div>
      </div>

      <!-- trip history -->
      <div class="card" v-if="trip.history.length">
        <div class="eyebrow">Past trips</div>
        <div v-for="t in trip.history" :key="t.id" class="trip-row">
          <div>
            <div class="trip-route">{{ t.from }} → {{ t.to }}</div>
            <div class="trip-meta">{{ t.date }} · {{ t.parcels.length }} parcel{{ t.parcels.length !== 1 ? 's' : '' }}</div>
          </div>
          <CChip variant="success">+{{ t.parcels.reduce((s,p) => s+p.pay, 0) }} TND</CChip>
        </div>
      </div>

      <!-- send a parcel CTA -->
      <div class="cta-card" @click="router.push('/post')">
        <div class="cta-body">
          <div class="cta-title">Need to send something?</div>
          <div class="cta-sub">Post a parcel and a traveler going your way will bring it.</div>
        </div>
        <ArrowRight :size="20" color="var(--accent)"/>
      </div>

      <!-- verification -->
      <div class="card">
        <div class="eyebrow">Verified</div>
        <div v-for="v in verifications" :key="v.label" class="verify-row">
          <div style="display:flex;gap:10px;align-items:center">
            <Shield :size="17" color="var(--info)"/>
            <span class="verify-label">{{ v.label }}</span>
          </div>
          <CChip variant="success" dot>{{ v.val }}</CChip>
        </div>
      </div>

      <CBtn variant="ghost" style="width:100%;color:var(--danger)" @click="router.push('/onboard')">
        Log out
      </CBtn>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Settings, Check, Shield, ArrowRight } from 'lucide-vue-next'
import { useUserStore } from '../stores/user'
import { useTripStore } from '../stores/trip'
import TopBar from '../components/TopBar.vue'
import CBtn   from '../components/CBtn.vue'
import CChip  from '../components/CChip.vue'

const router = useRouter()
const user   = useUserStore()
const trip   = useTripStore()

const editing  = ref(false)
const editName = ref(user.name)

watch(editing, v => {
  if (!v && editName.value.trim()) user.name = editName.value.trim()
})

const verifications = [
  { label: 'Phone',       val: 'Verified' },
  { label: 'National ID', val: 'Verified' },
  { label: 'Passport',    val: 'Verified' },
]
</script>

<style scoped>
.profile-screen { flex:1;display:flex;flex-direction:column;overflow:hidden; }
.icon-btn { background:none;border:none;cursor:pointer;display:flex;padding:0; }
.scroll { flex:1;overflow-y:auto;padding:0 20px 20px;display:grid;gap:14px;align-content:start; }

.hero { background:var(--ink);border-radius:20px;padding:20px;position:relative;overflow:hidden;display:grid;gap:14px; }
.hero-glow { position:absolute;top:-50px;right:-40px;width:160px;height:160px;background:radial-gradient(circle,rgba(229,72,77,0.6),transparent 65%);pointer-events:none; }
.hero-avatar { position:relative;width:52px;height:52px;border-radius:999px;background:linear-gradient(135deg,#FBDCDE,#F29BA0);color:#5C1418;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700; }
.hero-info { position:relative; }
.hero-name { font-family:var(--font-display);font-size:22px;font-weight:800;letter-spacing:-0.02em;text-transform:uppercase;line-height:1;color:#fff; }
.hero-meta { font-size:12px;color:rgba(255,255,255,0.45);margin-top:4px; }
.name-input { font-family:var(--font-display);font-size:22px;font-weight:800;letter-spacing:-0.02em;text-transform:uppercase;line-height:1;color:#fff;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.3);border-radius:8px;padding:4px 8px;outline:none;width:100%; }
.hero-stats { display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);position:relative; }
.hstat-val { font-family:var(--font-mono);font-size:22px;font-weight:500;color:#fff; }
.hstat-val.accent { color:var(--accent); }
.hstat-label { font-size:9px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:rgba(255,255,255,0.4); }

.card { background:var(--surface);border-radius:18px;padding:18px;box-shadow:var(--shadow-xs);display:grid;gap:0; }
.eyebrow { font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-3);margin-bottom:10px; }

.trip-row { display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line-subtle); }
.trip-row:last-child { border-bottom:0; }
.trip-route { font-size:13px;font-weight:600;color:var(--ink); }
.trip-meta { font-size:11px;color:var(--ink-3); }

.cta-card { background:var(--accent-soft);border-radius:18px;padding:16px 18px;display:flex;align-items:center;gap:12px;cursor:pointer; }
.cta-body { flex:1; }
.cta-title { font-size:14px;font-weight:700;color:var(--ink); }
.cta-sub { font-size:12px;color:var(--ink-3);margin-top:2px; }

.verify-row { display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line-subtle); }
.verify-row:last-child { border-bottom:0; }
.verify-label { font-size:13px;font-weight:600;color:var(--ink); }
</style>
