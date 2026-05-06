import { defineStore } from 'pinia'
import { computed } from 'vue'
import { useAuthStore } from './auth'

export const useUserStore = defineStore('user', () => {
  const auth = useAuthStore()

  const name     = computed(() => auth.current?.name     ?? 'Guest')
  const phone    = computed(() => auth.current?.phone    ?? '')
  const joinedAt = computed(() => {
    const d = auth.current?.joinedAt
    if (!d) return 'Recently'
    return new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  })
  const city     = computed(() => auth.current?.city    ?? 'Tunis')
  const trips    = computed(() => auth.current?.trips   ?? 0)
  const rating   = computed(() => auth.current?.rating  ?? 5.0)
  const earnings = computed(() => auth.current?.earnings ?? 0)
  const initials = computed(() => name.value.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())

  function addEarnings(amount) {
    if (auth.current) auth.current.earnings = (auth.current.earnings ?? 0) + amount
  }
  function incrementTrips() {
    if (auth.current) auth.current.trips = (auth.current.trips ?? 0) + 1
  }

  return { name, phone, joinedAt, city, trips, rating, earnings, initials, addEarnings, incrementTrips }
})
