<template>
  <div class="welcome">
    <div class="welcome-top">
      <div class="logo-row">
        <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#E5484D"/>
          <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
        <span class="wordmark">CarryIt</span>
      </div>

      <div class="headline">
        Carry something,<br/>
        <em style="color:var(--accent)">earn something</em>.
      </div>
      <p class="sub">
        You're already going somewhere. Bring a parcel with you and get paid on delivery.
      </p>
    </div>

    <div class="welcome-art">
      <div class="art-card art-1">
        <div class="art-route">TUN → CDG</div>
        <div class="art-earn">+48 TND</div>
      </div>
      <div class="art-card art-2">
        <div class="art-route">ALG → LHR</div>
        <div class="art-earn">+62 TND</div>
      </div>
      <div class="art-card art-3">
        <div class="art-route">CMN → FCO</div>
        <div class="art-earn">+35 TND</div>
      </div>
    </div>

    <div class="welcome-footer">
      <CBtn size="lg" style="width:100%" @click="router.push('/signup')">
        Create account
      </CBtn>
      <CBtn variant="ghost" size="lg" style="width:100%" @click="router.push('/login')">
        Sign in
      </CBtn>
      <p class="terms">
        By continuing you agree to our
        <span style="color:var(--accent);font-weight:600">Terms</span> &amp;
        <span style="color:var(--accent);font-weight:600">Privacy Policy</span>.
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import CBtn from '../components/CBtn.vue'
const router = useRouter()
</script>

<style scoped>
.welcome {
  width: 100%;
  max-width: 440px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 52px 28px 36px;
  gap: 32px;
}

.welcome-top { display: flex; flex-direction: column; gap: 20px; }
.logo-row { display: flex; align-items: center; gap: 12px; }
.wordmark { font-size: 26px; font-weight: 800; letter-spacing: -0.03em; color: var(--ink); }
.headline { font-family: var(--font-display); font-size: 48px; line-height: 1.02; letter-spacing: -0.02em; color: var(--ink); }
.sub { font-size: 15px; color: var(--ink-3); line-height: 1.6; margin: 0; }

/* Art cards */
.welcome-art { position: relative; height: 120px; flex-shrink: 0; }
.art-card {
  position: absolute;
  background: var(--surface);
  border-radius: 14px;
  padding: 12px 16px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.art-route { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink-3); text-transform: uppercase; }
.art-earn  { font-family: var(--font-mono); font-size: 20px; font-weight: 600; color: var(--success); }
.art-1 { top: 0;    left: 0;    transform: rotate(-4deg); z-index: 1; }
.art-2 { top: 10px; left: 90px; transform: rotate(2deg);  z-index: 2; background: var(--ink); }
.art-2 .art-route { color: rgba(255,255,255,0.5); }
.art-2 .art-earn  { color: var(--accent); }
.art-3 { top: 4px;  left: 210px; transform: rotate(-2deg); z-index: 1; }

.welcome-footer { margin-top: auto; display: flex; flex-direction: column; gap: 10px; }
.terms { text-align: center; font-size: 11px; color: var(--ink-3); line-height: 1.5; margin: 0; }
</style>
