<template>
  <div class="login">
    <div class="login-logo">
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#E5484D"/>
        <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <span class="wordmark">CarryIt</span>
    </div>

    <div class="body">
      <div class="headline">
        <template v-if="step === 'phone'">
          Carry something,<br/><em style="color:var(--accent)">earn something</em>.
        </template>
        <template v-else>
          Check your<br/><em style="color:var(--accent)">messages</em>.
        </template>
      </div>
      <p class="sub">
        {{ step === 'phone'
          ? "You're already going. Take a parcel with you."
          : `We sent a 6-digit code to ${phone || '+216 ••• •••'}.` }}
      </p>

      <CField v-if="step === 'phone'" v-model="phone" label="Phone number" placeholder="98 123 456">
        <template #prefix><span class="prefix">🇹🇳 +216</span></template>
      </CField>
      <CField v-else v-model="code" label="6-digit code" placeholder="• • • • • •"/>

      <CBtn size="lg" style="width:100%" @click="next">
        {{ step === 'phone' ? "Let's go" : "Verify" }}
      </CBtn>
    </div>

    <p class="terms">
      By continuing you agree to our
      <span style="color:var(--accent);font-weight:600">terms</span> &amp;
      <span style="color:var(--accent);font-weight:600">privacy</span>.
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CBtn   from '../components/CBtn.vue'
import CField from '../components/CField.vue'

const router = useRouter()
const step   = ref('phone')
const phone  = ref('')
const code   = ref('')

function next() {
  if (step.value === 'phone') { step.value = 'code'; return }
  router.push('/match')
}
</script>

<style scoped>
.login { flex:1;display:flex;flex-direction:column;padding:28px 24px 24px; }
.login-logo { display:flex;align-items:center;gap:10px; }
.wordmark { font-size:20px;font-weight:800;letter-spacing:-0.03em;color:var(--ink); }
.body { flex:1;display:flex;flex-direction:column;justify-content:center;gap:24px; }
.headline { font-family:var(--font-display);font-size:46px;line-height:1.02;letter-spacing:-0.02em;color:var(--ink); }
.sub { font-size:14px;color:var(--ink-3);line-height:1.55;margin:0; }
.prefix { font-size:14px;font-weight:600;color:var(--ink);white-space:nowrap; }
.terms { font-size:11px;color:var(--ink-3);text-align:center;line-height:1.5; }
</style>
