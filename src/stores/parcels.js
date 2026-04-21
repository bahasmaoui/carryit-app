import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const SEED_PARCELS = [
  { id: 'p1', title: 'Handmade pottery set',     weight: 3.2, dims: '30×20×18 cm', w: 120, h: 80,  pay: 48, tags: ['Fragile'],           sender: 'Ines K.',    senderInit: 'IK', thumb: 'linear-gradient(135deg,#EADFCF,#C4A478)', iconColor: '#8C6E3D', route: 'TUN-CDG', category: 'fragile' },
  { id: 'p2', title: 'Legal documents',           weight: 0.4, dims: 'A4 envelope',  w: 80,  h: 40,  pay: 30, tags: ['Priority','Signature'], sender: 'Youssef B.', senderInit: 'YB', thumb: 'linear-gradient(135deg,#E3E8DF,#9AAE98)', iconColor: '#3E6B8E', route: 'TUN-CDG', category: 'docs' },
  { id: 'p3', title: 'Birthday gift box',         weight: 1.8, dims: '25×25×15 cm', w: 100, h: 60,  pay: 35, tags: ['Not urgent'],         sender: 'Amira L.',   senderInit: 'AL', thumb: 'linear-gradient(135deg,#F4E3D1,#C47A3A)', iconColor: '#C47A3A', route: 'TUN-CDG', category: 'gift' },
  { id: 'p4', title: 'Vintage book collection',   weight: 4.5, dims: '35×25×20 cm', w: 140, h: 100, pay: 52, tags: ['Heavy'],              sender: 'Sami R.',    senderInit: 'SR', thumb: 'linear-gradient(135deg,#FBDCDE,#E5484D)', iconColor: '#5C1418', route: 'TUN-CDG', category: 'gift' },
  { id: 'p5', title: 'Olive oil (2 bottles)',     weight: 2.6, dims: '20×15×30 cm', w: 80,  h: 120, pay: 40, tags: ['Liquid'],             sender: 'Fatma T.',   senderInit: 'FT', thumb: 'linear-gradient(135deg,#E8F0DC,#7A9C4A)', iconColor: '#3D6020', route: 'TUN-CDG', category: 'food' },
  { id: 'p6', title: 'Electronics accessories',   weight: 1.2, dims: '20×15×10 cm', w: 80,  h: 40,  pay: 38, tags: ['Handle with care'],   sender: 'Karim B.',   senderInit: 'KB', thumb: 'linear-gradient(135deg,#E3E3F4,#8B8BCC)', iconColor: '#3A3A8C', route: 'TUN-CDG', category: 'electronics' },
  { id: 'p7', title: 'Jasmine perfume set',       weight: 0.8, dims: '15×12×10 cm', w: 60,  h: 40,  pay: 28, tags: ['Fragile','Liquid'],   sender: 'Nour S.',    senderInit: 'NS', thumb: 'linear-gradient(135deg,#F9EDF4,#D98BC4)', iconColor: '#8C3A70', route: 'TUN-CDG', category: 'fragile' },
  { id: 'p8', title: 'Handwoven carpet (small)',  weight: 3.8, dims: '50×30×5 cm',  w: 160, h: 20,  pay: 55, tags: ['Rolled'],             sender: 'Leyla M.',   senderInit: 'LM', thumb: 'linear-gradient(135deg,#F4EAD1,#C09B4A)', iconColor: '#7A5E20', route: 'TUN-CDG', category: 'gift' },
]

export const useParcelStore = defineStore('parcels', () => {
  const all      = ref([...SEED_PARCELS])
  const rejected = ref([])

  const available = computed(() =>
    all.value.filter(p => !rejected.value.includes(p.id) && p.status !== 'matched')
  )

  function addParcel(parcel) {
    all.value.unshift({ ...parcel, id: 'u' + Date.now() })
  }

  function rejectParcel(id) {
    rejected.value.push(id)
  }

  function markMatched(id) {
    const p = all.value.find(p => p.id === id)
    if (p) p.status = 'matched'
  }

  function reset() {
    rejected.value = []
    all.value.forEach(p => { if (p.status === 'matched') delete p.status })
  }

  return { all, available, addParcel, rejectParcel, markMatched, reset }
}, { persist: true })
