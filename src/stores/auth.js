import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const ADMIN_SEED = {
  id: 'admin-1',
  name: 'Admin',
  phone: '22222222',
  password: 'admin123',
  role: 'admin',
  joinedAt: new Date().toISOString(),
}

export const useAuthStore = defineStore('auth', () => {
  // All registered users
  const users   = ref([ADMIN_SEED])
  // Currently logged-in user id
  const currentId = ref(null)

  const current  = computed(() => users.value.find(u => u.id === currentId.value) ?? null)
  const isAdmin  = computed(() => current.value?.role === 'admin')
  const isLogged = computed(() => !!current.value)

  function login(phone, password) {
    const clean = phone.replace(/\s/g, '')
    const user  = users.value.find(u => u.phone.replace(/\s/g, '') === clean && u.password === password)
    if (!user) return { ok: false, error: 'Wrong phone number or password.' }
    currentId.value = user.id
    return { ok: true, role: user.role }
  }

  function signup(name, phone, password) {
    const clean = phone.replace(/\s/g, '')
    if (users.value.find(u => u.phone.replace(/\s/g, '') === clean)) {
      return { ok: false, error: 'An account with this phone number already exists.' }
    }
    const newUser = {
      id:       'u-' + Date.now(),
      name:     name.trim(),
      phone:    clean,
      password,
      role:     'traveler',
      joinedAt: new Date().toISOString(),
      trips:    0,
      rating:   5.0,
      earnings: 0,
    }
    users.value.push(newUser)
    currentId.value = newUser.id
    return { ok: true, role: 'traveler' }
  }

  function logout() {
    currentId.value = null
  }

  // Admin helpers
  const allUsers    = computed(() => users.value.filter(u => u.role !== 'admin'))
  const totalUsers  = computed(() => allUsers.value.length)

  return { users, current, currentId, isAdmin, isLogged, login, signup, logout, allUsers, totalUsers }
}, { persist: true })
