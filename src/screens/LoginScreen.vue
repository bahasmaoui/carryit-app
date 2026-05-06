<template>
  <div class="auth-screen">
    <button class="back-btn" @click="router.push('/welcome')">
      <ArrowLeft :size="18"/> Back
    </button>

    <div class="auth-top">
      <div class="auth-title">Welcome back</div>
      <div class="auth-sub">Sign in to your CarryIt account.</div>
    </div>

    <div class="auth-form">
      <CField v-model="phone" label="Phone number" placeholder="22 123 456" :error="errors.phone" type="tel">
        <template #prefix><span class="prefix">🇹🇳 +216</span></template>
      </CField>

      <CField
        v-model="password"
        label="Password"
        placeholder="Your password"
        :type="showPw ? 'text' : 'password'"
        :error="errors.password"
      >
        <template #suffix>
          <button class="toggle-pw" @click="showPw = !showPw" type="button">
            <component :is="showPw ? EyeOff : Eye" :size="16"/>
          </button>
        </template>
      </CField>

      <div v-if="errors.global" class="global-error">{{ errors.global }}</div>

      <button class="btn-primary" @click="submit" :disabled="loading">
        <span v-if="loading" class="loading-row"><span class="spinner"/>Signing in…</span>
        <span v-else>Sign in</span>
      </button>
    </div>

    <div class="auth-switch">
      Don't have an account?
      <span class="link" @click="router.push('/signup')">Create one</span>
    </div>

    <div class="demo-hint">
      <strong>Demo admin</strong> · phone <code>22222222</code> · password <code>admin123</code>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Eye, EyeOff } from 'lucide-vue-next'
import { useAuthStore } from '../stores/auth'
import CField from '../components/CField.vue'

const router = useRouter()
const auth   = useAuthStore()

const phone    = ref('')
const password = ref('')
const showPw   = ref(false)
const loading  = ref(false)
const errors   = reactive({ phone: '', password: '', global: '' })

function submit() {
  errors.phone    = phone.value.trim() ? '' : 'Required'
  errors.password = password.value     ? '' : 'Required'
  errors.global   = ''
  if (errors.phone || errors.password) return

  loading.value = true
  setTimeout(() => {
    const res = auth.login(phone.value, password.value)
    loading.value = false
    if (!res.ok) { errors.global = res.error; return }
    router.push(res.role === 'admin' ? '/admin' : '/match')
  }, 600)
}
</script>

<style scoped>
.auth-screen {
  width: 100%;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  padding: 52px 24px 40px;
  gap: 28px;
}
.back-btn {
  display: flex; align-items: center; gap: 6px;
  background: none; border: none; cursor: pointer;
  font-family: var(--font-sans); font-size: 13px; font-weight: 600;
  color: var(--ink-3); padding: 0;
}
.auth-top { display: flex; flex-direction: column; gap: 6px; }
.auth-title { font-size: 32px; font-weight: 800; letter-spacing: -0.03em; color: var(--ink); line-height: 1.1; }
.auth-sub { font-size: 14px; color: var(--ink-3); }
.auth-form { display: flex; flex-direction: column; gap: 14px; }
.prefix { font-size: 14px; font-weight: 600; color: var(--ink); white-space: nowrap; }
.toggle-pw { background: none; border: none; cursor: pointer; display: flex; color: var(--ink-3); padding: 0; }
.global-error {
  font-size: 13px; color: var(--danger); font-weight: 500;
  background: var(--danger-soft); padding: 10px 14px; border-radius: var(--radius-sm);
}
.btn-primary {
  width: 100%; padding: 16px;
  background: var(--accent); color: #fff;
  border: none; border-radius: var(--radius-md);
  font-family: var(--font-sans); font-size: 15px; font-weight: 700;
  cursor: pointer; transition: background 140ms; letter-spacing: -0.01em;
}
.btn-primary:hover:not(:disabled) { background: var(--accent-hover); }
.btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
.loading-row { display: flex; align-items: center; gap: 8px; justify-content: center; }
.auth-switch { font-size: 13px; color: var(--ink-3); text-align: center; margin-top: auto; }
.link { color: var(--accent); font-weight: 700; cursor: pointer; }
.demo-hint {
  font-size: 11px; color: var(--ink-4); text-align: center;
  background: var(--paper-2); padding: 10px 14px; border-radius: var(--radius-sm); line-height: 1.6;
}
.demo-hint code { font-family: var(--font-mono); color: var(--ink-2); }
.spinner {
  width: 15px; height: 15px; border-radius: 999px;
  border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff;
  animation: spin .7s linear infinite; flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
