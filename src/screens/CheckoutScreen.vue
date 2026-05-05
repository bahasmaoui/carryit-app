<template>
  <div class="checkout">
    <div class="checkout-header">
      <button class="icon-btn" @click="router.back()"><ArrowLeft :size="22" color="var(--ink-2)"/></button>
      <div class="header-title">Claim payout</div>
      <div style="width:22px"/>
    </div>

    <div class="checkout-body">
      <!-- Left: summary -->
      <div class="summary-col">
        <div class="amount-card">
          <div class="amount-label">You earned</div>
          <div class="amount-big">{{ trip.totalPayout }} <span class="amount-curr">TND</span></div>
          <div class="amount-sub">
            {{ trip.acceptedParcels.length }} parcel{{ trip.acceptedParcels.length !== 1 ? 's' : '' }} ·
            {{ trip.current?.from }} → {{ trip.current?.to }}
          </div>
        </div>

        <div class="breakdown">
          <div class="eyebrow">Breakdown</div>
          <div v-for="p in trip.acceptedParcels" :key="p.id" class="b-row">
            <span class="b-title">{{ p.title }}</span>
            <span class="b-pay">+{{ p.pay }} TND</span>
          </div>
          <div class="b-row fee"><span>CarryIt fee (5%)</span><span class="red">-{{ Math.round(trip.totalPayout * 0.05) }} TND</span></div>
          <div class="b-total">
            <span>You receive</span>
            <span class="b-total-val">{{ Math.round(trip.totalPayout * 0.95) }} TND</span>
          </div>
        </div>
      </div>

      <!-- Right: stripe form -->
      <div class="form-col">
        <div class="stripe-form">
          <div class="stripe-top">
            <svg width="44" height="18" viewBox="0 0 60 25">
              <text x="0" y="20" font-family="'Helvetica Neue',sans-serif" font-size="22" font-weight="700" fill="#635BFF">stripe</text>
            </svg>
            <span class="secure-badge">
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none" stroke="#2FB567" stroke-width="1.5"><rect x="1" y="5" width="8" height="6" rx="1"/><path d="M3 5V3.5a2 2 0 0 1 4 0V5"/></svg>
              SSL Secure
            </span>
          </div>

          <div class="form-title">Payout to card</div>

          <div class="fields">
            <div class="s-field full">
              <div class="s-label">Card number</div>
              <div class="s-wrap" :class="{ focus: ff === 'card' }">
                <input v-model="card.number" class="s-input" placeholder="1234 5678 9012 3456" maxlength="19" @input="formatCard" @focus="ff='card'" @blur="ff=null"/>
                <div class="card-brand">{{ cardBrand }}</div>
              </div>
            </div>
            <div class="s-field half">
              <div class="s-label">Expiry</div>
              <div class="s-wrap" :class="{ focus: ff === 'exp' }">
                <input v-model="card.expiry" class="s-input" placeholder="MM / YY" maxlength="7" @input="formatExpiry" @focus="ff='exp'" @blur="ff=null"/>
              </div>
            </div>
            <div class="s-field half">
              <div class="s-label">CVC</div>
              <div class="s-wrap" :class="{ focus: ff === 'cvc' }">
                <input v-model="card.cvc" class="s-input" placeholder="123" maxlength="3" @focus="ff='cvc'" @blur="ff=null"/>
              </div>
            </div>
            <div class="s-field full">
              <div class="s-label">Name on card</div>
              <div class="s-wrap" :class="{ focus: ff === 'name' }">
                <input v-model="card.name" class="s-input" :placeholder="user.name" @focus="ff='name'" @blur="ff=null"/>
              </div>
            </div>
          </div>

          <div v-if="formError" class="form-error">{{ formError }}</div>

          <button class="pay-btn" :disabled="paying" @click="pay">
            <div v-if="paying" style="display:flex;align-items:center;gap:10px"><div class="spinner"/>Processing…</div>
            <div v-else style="display:flex;align-items:center;gap:8px">Claim {{ Math.round(trip.totalPayout * 0.95) }} TND <ArrowRight :size="18"/></div>
          </button>

          <div class="stripe-note">Powered by <strong>Stripe</strong> · Demo mode — your card won't be charged</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useTripStore } from '../stores/trip'
import { useUserStore } from '../stores/user'

const router = useRouter()
const trip   = useTripStore()
const user   = useUserStore()

const ff      = ref(null)
const paying  = ref(false)
const formError = ref('')
const card    = reactive({ number: '', expiry: '', cvc: '', name: '' })

const cardBrand = computed(() => {
  const n = card.number.replace(/\s/g, '')
  if (n.startsWith('4')) return '💳 Visa'
  if (n.startsWith('5')) return '💳 MC'
  return '💳'
})

function formatCard(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 16)
  card.number = v.replace(/(.{4})/g, '$1 ').trim()
}
function formatExpiry(e) {
  let v = e.target.value.replace(/\D/g, '').slice(0, 4)
  if (v.length > 2) v = v.slice(0,2) + ' / ' + v.slice(2)
  card.expiry = v
}
function validate() {
  if (card.number.replace(/\s/g, '').length < 16) { formError.value = 'Please enter a valid card number'; return false }
  if (!card.expiry.includes('/')) { formError.value = 'Please enter a valid expiry date'; return false }
  if (card.cvc.length < 3) { formError.value = 'Please enter a valid CVC'; return false }
  formError.value = ''; return true
}
function pay() {
  if (!validate()) return
  paying.value = true
  setTimeout(() => {
    user.addEarnings(trip.totalPayout)
    user.incrementTrips()
    trip.completeTrip()
    router.push('/success')
  }, 2200)
}
</script>

<style scoped>
.checkout { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
.icon-btn { background: none; border: none; cursor: pointer; display: flex; padding: 0; }

.checkout-header { display: flex; align-items: center; justify-content: space-between; padding: 14px 20px 8px; border-bottom: 1px solid var(--line-subtle); flex-shrink: 0; }
.header-title { font-size: 15px; font-weight: 700; color: var(--ink); }

.checkout-body { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; padding: 16px 20px 24px; }

.amount-card { background: var(--ink); border-radius: 20px; padding: 20px; color: #fff; }
.amount-label { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.5); }
.amount-big   { font-family: var(--font-mono); font-size: 44px; font-weight: 500; letter-spacing: -0.03em; margin: 4px 0; }
.amount-curr  { font-size: 18px; color: rgba(255,255,255,0.5); }
.amount-sub   { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 4px; }

.breakdown { background: var(--surface); border-radius: 18px; padding: 16px; box-shadow: var(--shadow-xs); }
.eyebrow { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 8px; }
.b-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--line-subtle); font-size: 13px; }
.b-row:last-of-type { border-bottom: 0; }
.b-row.fee { color: var(--ink-3); }
.b-title { color: var(--ink-2); }
.b-pay { font-family: var(--font-mono); color: var(--success); font-weight: 600; }
.b-total { display: flex; justify-content: space-between; padding-top: 10px; margin-top: 2px; border-top: 2px solid var(--line-strong); font-size: 14px; font-weight: 700; color: var(--ink); }
.b-total-val { font-family: var(--font-mono); color: var(--accent); }
.red { color: var(--danger); font-family: var(--font-mono); }

/* Stripe form */
.stripe-form { background: var(--surface); border-radius: 20px; padding: 20px; box-shadow: var(--shadow-sm); display: grid; gap: 14px; }
.stripe-top { display: flex; align-items: center; justify-content: space-between; }
.secure-badge { display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 600; color: var(--success); }
.form-title { font-size: 16px; font-weight: 700; color: var(--ink); }

.fields { display: flex; flex-wrap: wrap; gap: 10px; }
.s-field { display: grid; gap: 5px; }
.s-field.full { width: 100%; }
.s-field.half { flex: 1; min-width: 100px; }
.s-label { font-size: 11px; font-weight: 600; color: var(--ink-2); }
.s-wrap { display: flex; align-items: center; border: 1.5px solid var(--line); border-radius: 10px; padding: 0 12px; background: var(--paper); transition: all 140ms; }
.s-wrap.focus { border-color: #635BFF; box-shadow: 0 0 0 3px rgba(99,91,255,0.15); }
.s-input { flex: 1; border: none; background: transparent; padding: 12px 0; font-family: var(--font-mono); font-size: 14px; color: var(--ink); outline: none; }
.s-input::placeholder { color: var(--ink-4); font-family: var(--font-sans); }
.card-brand { font-size: 11px; color: var(--ink-3); }
.form-error { font-size: 12px; color: var(--danger); }

.pay-btn {
  width: 100%; padding: 15px 24px; border-radius: 999px; border: 0;
  background: var(--accent); color: #fff;
  font-family: var(--font-sans); font-size: 15px; font-weight: 600;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow-accent); transition: all 160ms;
}
.pay-btn:disabled { background: var(--paper-2); color: var(--ink-4); box-shadow: none; cursor: not-allowed; }
.stripe-note { text-align: center; font-size: 10px; color: var(--ink-4); }
.stripe-note strong { color: var(--ink-3); }

.spinner { width: 16px; height: 16px; border-radius: 999px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* Desktop */
@media (min-width: 768px) {
  .checkout-header { padding: 28px 32px 20px; }
  .header-title { font-size: 18px; }
  .checkout-body { flex-direction: row; align-items: flex-start; gap: 24px; padding: 28px 32px; overflow-y: auto; }
  .summary-col { flex: 1; display: flex; flex-direction: column; gap: 16px; }
  .form-col     { flex: 1; }
}
</style>
