<template>
  <div class="login">
    <div class="login-logo">
      <div class="login-mark">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#E5484D"/>
          <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
          <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="login-wordmark">CarryIt</div>
    </div>

    <div class="login-body">
      <div class="login-headline">
        <template v-if="step === 'phone'">
          Carry something,<br/>
          <em style="color: var(--accent)">earn something</em>.
        </template>
        <template v-else>
          Check your <em style="color: var(--accent)">messages</em>.
        </template>
      </div>
      <div class="login-sub">
        {{ step === 'phone'
          ? "You're already going. Take a parcel with you."
          : `We sent a 6-digit code to ${phone || '+216 ••• •••'}.` }}
      </div>

      <CField
        v-if="step === 'phone'"
        v-model="phone"
        label="Phone"
        placeholder="98 123 456"
      >
        <template #prefix>
          <span style="font-size:14px;font-weight:600;color:var(--ink)">🇹🇳 +216</span>
        </template>
      </CField>
      <CField
        v-else
        v-model="code"
        label="6-digit code"
        placeholder="• • • • • •"
      />

      <CBtn size="lg" style="width:100%" @click="step === 'phone' ? step = 'code' : emit('login')">
        {{ step === 'phone' ? "Let's go" : "I'm in" }}
      </CBtn>
    </div>

    <div class="login-terms">
      By continuing, you agree to our
      <span style="color:var(--accent);font-weight:600">terms</span> and
      <span style="color:var(--accent);font-weight:600">privacy</span>.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CBtn from '../components/CBtn.vue'
import CField from '../components/CField.vue'

const emit = defineEmits(['login'])
const step = ref('phone')
const phone = ref('')
const code = ref('')
</script>

<style scoped>
.login {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px 20px 20px;
}
.login-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}
.login-wordmark {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.login-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
}
.login-headline {
  font-family: var(--font-display);
  font-size: 48px;
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: var(--ink);
}
.login-sub {
  margin-top: -16px;
  font-size: 14px;
  color: var(--ink-3);
  line-height: 1.5;
}
.login-terms {
  font-size: 12px;
  color: var(--ink-3);
  text-align: center;
  line-height: 1.5;
}
</style>
