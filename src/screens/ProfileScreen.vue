<template>
  <div class="profile-screen">
    <TopBar subtitle="You" title="Leila M.">
      <template #trailing>
        <button class="icon-btn"><Settings :size="22" color="var(--ink-2)"/></button>
      </template>
    </TopBar>

    <div class="profile-scroll">
      <!-- hero card -->
      <div class="hero-card">
        <div class="hero-glow"/>
        <div class="hero-content">
          <div class="hero-top">
            <div class="hero-avatar">LM</div>
            <div>
              <div class="hero-name">Verified traveler</div>
              <div class="hero-since">Since May 2024 · Tunis</div>
            </div>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-val">23</div>
              <div class="hero-stat-label">Trips</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val">4.9</div>
              <div class="hero-stat-label">Rating</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-val" style="color:var(--accent)">1.2K</div>
              <div class="hero-stat-label">TND earned</div>
            </div>
          </div>
        </div>
      </div>

      <!-- verification -->
      <div class="card">
        <div class="eyebrow">Verified</div>
        <div v-for="r in verifications" :key="r.l" class="verify-row">
          <div class="verify-left">
            <Shield :size="18" color="var(--info)"/>
            <span class="verify-label">{{ r.l }}</span>
          </div>
          <span class="verify-val">{{ r.v }}</span>
        </div>
      </div>

      <CBtn variant="ghost" style="width:100%">Log out</CBtn>
    </div>
  </div>
</template>

<script setup>
import { Settings, Shield } from 'lucide-vue-next'
import TopBar from '../components/TopBar.vue'
import CBtn from '../components/CBtn.vue'

const verifications = [
  { l: 'Phone',       v: '+216 ••• 456' },
  { l: 'National ID', v: 'Verified Apr 2024' },
  { l: 'Passport',    v: 'Verified Mar 2025' },
]
</script>

<style scoped>
.profile-screen { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }
.profile-scroll { flex: 1; overflow-y: auto; padding: 0 20px 20px; display: grid; gap: 16px; align-content: start; }

.hero-card {
  background: var(--ink);
  color: #fff;
  border-radius: 20px;
  padding: 20px;
  position: relative;
  overflow: hidden;
}
.hero-glow {
  position: absolute;
  top: -60px; right: -40px;
  width: 180px; height: 180px;
  background: radial-gradient(circle, rgba(229,72,77,0.6), transparent 65%);
  pointer-events: none;
}
.hero-content { position: relative; }
.hero-top { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.hero-avatar {
  width: 56px; height: 56px;
  border-radius: 999px;
  background: linear-gradient(135deg, #FBDCDE, #F29BA0);
  color: #5C1418;
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 700;
}
.hero-name { font-family: var(--font-display); font-size: 22px; font-weight: 800; letter-spacing: -0.02em; text-transform: uppercase; line-height: 1; }
.hero-since { font-size: 12px; color: var(--ink-5); margin-top: 4px; }
.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid rgba(255,255,255,0.1);
}
.hero-stat-val { font-family: var(--font-mono); font-size: 22px; font-weight: 500; }
.hero-stat-label { font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-5); }

.card { background: var(--surface); border-radius: 18px; padding: 18px; box-shadow: var(--shadow-xs); }
.eyebrow { font-size: 10px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 10px; }

.verify-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--line-subtle);
}
.verify-row:last-child { border-bottom: 0; }
.verify-left { display: flex; gap: 10px; align-items: center; }
.verify-label { font-size: 14px; font-weight: 600; color: var(--ink); }
.verify-val { font-size: 12px; color: var(--ink-3); }
</style>
