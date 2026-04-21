import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name     = ref('Leila M.')
  const phone    = ref('+216 98 123 456')
  const joinedAt = ref('May 2024')
  const city     = ref('Tunis')
  const trips    = ref(23)
  const rating   = ref(4.9)
  const earnings = ref(1240)

  const initials = computed(() => name.value.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase())

  function addEarnings(amount) { earnings.value += amount }
  function incrementTrips()    { trips.value++ }
  function setProfile(data)    { Object.assign({ name, phone, city }, data) }

  return { name, phone, joinedAt, city, trips, rating, earnings, initials, addEarnings, incrementTrips, setProfile }
}, { persist: true })
