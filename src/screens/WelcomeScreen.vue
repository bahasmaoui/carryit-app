<template>
  <div class="welcome">
    <div class="welcome-top">
      <div class="logo-row">
        <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="9" fill="#E5484D"/>
          <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
        <span class="wordmark">CarryIt</span>
      </div>

      <div class="headline">
        Carry something,<br/>
        <span class="headline-accent">earn something.</span>
      </div>
      <p class="sub">
        You're already going somewhere. Bring a parcel with you and get paid on delivery.
      </p>
    </div>

    <div class="welcome-art" aria-hidden="true">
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
      <button class="btn-primary" @click="router.push('/signup')">Create account</button>
      <button class="btn-ghost"   @click="router.push('/login')">Sign in</button>
      <p class="terms">
        By continuing you agree to our
        <span class="link-accent">Terms</span> &amp;
        <span class="link-accent">Privacy Policy</span>.
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<style scoped>
.welcome {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  padding: 52px 24px 40px;
  gap: 36px;
}

.welcome-top { display: flex; flex-direction: column; gap: 20px; }

.logo-row { display: flex; align-items: center; gap: 11px; }
.wordmark { font-size: 24px; font-weight: 800; letter-spacing: -0.04em; color: var(--ink); }

.headline {
  font-size: 42px;
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: var(--ink);
}
.headline-accent { color: var(--accent); }
.sub { font-size: 15px; color: var(--ink-3); line-height: 1.65; margin: 0; font-weight: 400; }

/* Art cards */
.welcome-art { position: relative; height: 116px; flex-shrink: 0; overflow: hidden; }
.art-card {
  position: absolute;
  background: var(--surface);
  border-radius: var(--radius-md);
  padding: 11px 14px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.art-route { font-size: 10px; font-weight: 700; letter-spacing: 0.08em; color: var(--ink-3); text-transform: uppercase; }
.art-earn  { font-family: var(--font-mono); font-size: 18px; font-weight: 500; color: var(--success); }
.art-1 { top: 0;    left: 0;    transform: rotate(-4deg); z-index: 1; }
.art-2 { top: 8px;  left: 80px; transform: rotate(2deg);  z-index: 2; background: var(--ink); }
.art-2 .art-route { color: rgba(255,255,255,0.4); }
.art-2 .art-earn  { color: var(--accent); }
.art-3 { top: 4px;  left: 188px; transform: rotate(-2deg); z-index: 1; }

.welcome-footer { margin-top: auto; display: flex; flex-direction: column; gap: 10px; }

.btn-primary {
  width: 100%; padding: 16px;
  background: var(--accent); color: #fff;
  border: none; border-radius: var(--radius-md);
  font-family: var(--font-sans); font-size: 15px; font-weight: 700;
  cursor: pointer; transition: background 140ms; letter-spacing: -0.01em;
}
.btn-primary:hover { background: var(--accent-hover); }

.btn-ghost {
  width: 100%; padding: 15px;
  background: transparent; color: var(--ink-2);
  border: 1.5px solid var(--line-strong); border-radius: var(--radius-md);
  font-family: var(--font-sans); font-size: 15px; font-weight: 700;
  cursor: pointer; transition: border-color 140ms, background 140ms; letter-spacing: -0.01em;
}
.btn-ghost:hover { background: var(--paper-2); }

.terms { text-align: center; font-size: 11px; color: var(--ink-4); line-height: 1.6; margin: 4px 0 0; }
.link-accent { color: var(--accent); font-weight: 600; }
</style>
