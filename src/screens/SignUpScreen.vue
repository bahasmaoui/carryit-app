<template>
  <div class="auth-screen">
    <button class="back-btn" @click="router.push('/welcome')">
      <ArrowLeft :size="20"/> Back
    </button>

    <div class="auth-top">
      <div class="auth-title">Create account</div>
      <div class="auth-sub">Join thousands of travelers earning on every trip.</div>
    </div>

    <div class="auth-form">
      <CField v-model="name" label="Full name" placeholder="e.g. Amira Leila" :error="errors.name"/>

      <CField v-model="phone" label="Phone number" placeholder="22 123 456" :error="errors.phone" type="tel">
        <template #prefix><span class="prefix">🇹🇳 +216</span></template>
      </CField>

      <CField
        v-model="password"
        label="Password"
        placeholder="At least 6 characters"
        :type="showPw ? 'text' : 'password'"
        :error="errors.password"
      >
        <template #suffix>
          <button class="toggle-pw" @click="showPw = !showPw" type="button">
            <component :is="showPw ? EyeOff : Eye" :size="16"/>
          </button>
        </template>
      </CField>

      <CField
        v-model="confirm"
        label="Confirm password"
        placeholder="Repeat your password"
        :type="showPw ? 'text' : 'password'"
        :error="errors.confirm"
      />

      <!-- Password strength -->
      <div v-if="password" class="strength-bar">
        <div class="strength-fill" :style="{ width: strengthPct+'%', background: strengthColor }"/>
        <span class="strength-label" :style="{ color: strengthColor }">{{ strengthLabel }}</span>
      </div>

      <div v-if="errors.global" class="global-error">{{ errors.global }}</div>

      <CBtn size="lg" style="width:100%" @click="submit" :disabled="loading">
        <div v-if="loading" style="display:flex;align-items:center;gap:8px"><div class="spinner"/>Creating account…</div>
        <span v-else>Create account</span>
      </CBtn>
    </div>

    <div class="auth-switch">
      Already have an account?
      <span class="link" @click="router.push('/login')">Sign in</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Eye, EyeOff } from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'
import CBtn   from '../components/CBtn.vue'
import CField from '../components/CField.vue'

const router = useRouter()
const auth   = useAuthStore()

const name     = ref('')
const phone    = ref('')
const password = ref('')
const confirm  = ref('')
const showPw   = ref(false)
const loading  = ref(false)
const errors   = reactive({ name: '', phone: '', password: '', confirm: '', global: '' })

const strengthPct = computed(() => {
  const p = password.value
  if (!p) return 0
  let s = 0
  if (p.length >= 6)  s += 25
  if (p.length >= 10) s += 25
  if (/[A-Z]/.test(p)) s += 25
  if (/[0-9!@#$]/.test(p)) s += 25
  return s
})
const strengthColor = computed(() => {
  const s = strengthPct.value
  if (s <= 25) return 'var(--danger)'
  if (s <= 50) return 'var(--warning)'
  if (s <= 75) return 'var(--transit)'
  return 'var(--success)'
})
const strengthLabel = computed(() => {
  const s = strengthPct.value
  if (s <= 25) return 'Weak'
  if (s <= 50) return 'Fair'
  if (s <= 75) return 'Good'
  return 'Strong'
})

function submit() {
  errors.name    = name.value.trim()    ? '' : 'Required'
  errors.phone   = phone.value.trim()   ? '' : 'Required'
  errors.password = password.value.length >= 6 ? '' : 'At least 6 characters'
  errors.confirm  = confirm.value === password.value ? '' : 'Passwords do not match'
  errors.global   = ''
  if (errors.name || errors.phone || errors.password || errors.confirm) return

  loading.value = true
  setTimeout(() => {
    const res = auth.signup(name.value, phone.value, password.value)
    loading.value = false
    if (!res.ok) { errors.global = res.error; return }
    router.push('/match')
  }, 800)
}
</script>

<style scoped>
.auth-screen { width: 100%; max-width: 440px; min-height: 100vh; display: flex; flex-direction: column; padding: 48px 28px 36px; gap: 24px; }
.back-btn { display: flex; align-items: center; gap: 6px; background: none; border: none; cursor: pointer; font-family: var(--font-sans); font-size: 13px; font-weight: 600; color: var(--ink-3); padding: 0; }
.auth-top { display: flex; flex-direction: column; gap: 6px; }
.auth-title { font-family: var(--font-display); font-size: 36px; font-weight: 800; letter-spacing: -0.02em; color: var(--ink); text-transform: uppercase; line-height: 1; }
.auth-sub { font-size: 14px; color: var(--ink-3); }
.auth-form { display: flex; flex-direction: column; gap: 12px; }
.prefix { font-size: 14px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.toggle-pw { background: none; border: none; cursor: pointer; display: flex; color: var(--ink-3); padding: 0; }
.strength-bar { background: var(--paper-2); border-radius: 999px; height: 4px; position: relative; overflow: hidden; }
.strength-fill { height: 100%; border-radius: 999px; transition: width .3s, background .3s; }
.strength-label { position: absolute; right: 0; top: -18px; font-size: 10px; font-weight: 700; }
.global-error { font-size: 13px; color: var(--danger); font-weight: 500; background: var(--danger-soft); padding: 10px 14px; border-radius: 10px; }
.auth-switch { font-size: 13px; color: var(--ink-3); text-align: center; }
.link { color: var(--accent); font-weight: 600; cursor: pointer; }
.spinner { width: 16px; height: 16px; border-radius: 999px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; animation: spin .7s linear infinite; flex-shrink: 0; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
