import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTripStore = defineStore('trip', () => {
  const current = ref(null)
  const history = ref([])

  const hasTrip      = computed(() => !!current.value)
  const acceptedParcels = computed(() => current.value?.parcels ?? [])
  const totalPayout  = computed(() => acceptedParcels.value.reduce((s, p) => s + p.pay, 0))
  const totalWeight  = computed(() => acceptedParcels.value.reduce((s, p) => s + p.weight, 0))
  const fillPct      = computed(() => {
    if (!current.value) return 0
    const used = acceptedParcels.value.reduce((s, p) => s + p.w * p.h, 0)
    const cap  = current.value.maxW * current.value.maxH
    return cap > 0 ? Math.min(100, Math.round(used / cap * 100)) : 0
  })

  function createTrip(data) {
    current.value = {
      id: Date.now(),
      from: data.from,
      to: data.to,
      date: data.date,
      maxWeight: data.maxWeight,
      maxW: data.dimL,
      maxH: data.dimH,
      parcels: [],
      status: 'active',
    }
  }

  function acceptParcel(parcel) {
    if (!current.value) return
    if (!current.value.parcels.find(p => p.id === parcel.id)) {
      current.value.parcels.push({ ...parcel })
    }
  }

  function removeParcel(parcelId) {
    if (!current.value) return
    current.value.parcels = current.value.parcels.filter(p => p.id !== parcelId)
  }

  function completeTrip() {
    if (!current.value) return
    history.value.unshift({ ...current.value, status: 'completed', completedAt: new Date().toISOString() })
    current.value = null
  }

  return { current, history, hasTrip, acceptedParcels, totalPayout, totalWeight, fillPct, createTrip, acceptParcel, removeParcel, completeTrip }
}, { persist: true })
