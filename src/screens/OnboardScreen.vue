<template>
  <div class="onboard">
    <div class="onboard-logo">
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#E5484D"/>
        <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <span class="wordmark">CarryIt</span>
    </div>

    <div class="onboard-body">
      <div class="headline">
        Carry something,<br/>
        <em style="color:var(--accent)">earn something</em>.
      </div>
      <p class="sub">You're already going. Take a parcel with you and get paid on delivery.</p>

      <CField v-model="name" label="Your name" placeholder="e.g. Leila M." :error="err"/>

      <CBtn size="lg" style="width:100%" @click="go">Let's go</CBtn>
    </div>

    <p class="terms">
      By continuing you agree to our
      <span style="color:var(--accent);font-weight:600">terms</span> &amp;
      <span style="color:var(--accent);font-weight:600">privacy policy</span>.
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import CField from '../components/CField.vue'
import CBtn   from '../components/CBtn.vue'

const router = useRouter()
const user   = useUserStore()
const name   = ref(user.name)
const err    = ref('')

function go() {
  if (!name.value.trim()) { err.value = 'Please enter your name'; return }
  user.name = name.value.trim()
  router.push('/match')
}
</script>

<style scoped>
.onboard { flex:1; display:flex; flex-direction:column; padding:28px 24px 24px; }
.onboard-logo { display:flex; align-items:center; gap:10px; }
.wordmark { font-size:20px; font-weight:800; letter-spacing:-0.03em; color:var(--ink); }
.onboard-body { flex:1; display:flex; flex-direction:column; justify-content:center; gap:24px; }
.headline { font-family:var(--font-display); font-size:46px; line-height:1.02; letter-spacing:-0.02em; color:var(--ink); }
.sub { font-size:14px; color:var(--ink-3); line-height:1.55; margin:0; }
.terms { font-size:11px; color:var(--ink-3); text-align:center; line-height:1.5; }
</style>
