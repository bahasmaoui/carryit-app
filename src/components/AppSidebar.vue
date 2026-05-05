<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="sidebar-logo" @click="router.push('/match')">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="8" fill="#E5484D"/>
        <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
        <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>
      <span class="logo-word">CarryIt</span>
    </div>

    <!-- Active trip pill -->
    <div v-if="trip.hasTrip" class="trip-pill">
      <Plane :size="13"/>
      <span>{{ trip.current.from }} → {{ trip.current.to }}</span>
      <span class="trip-date">{{ trip.current.date }}</span>
    </div>
    <div v-else class="trip-pill inactive" @click="router.push('/trip/new')">
      <Plus :size="13"/>
      <span>Set up a trip</span>
    </div>

    <!-- Nav -->
    <nav class="sidebar-nav">
      <div
        v-for="item in navItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: route.path === item.path }"
        @click="router.push(item.path)"
      >
        <component :is="item.icon" :size="18"/>
        <span>{{ item.label }}</span>
        <div v-if="item.badge" class="nav-badge">{{ item.badge }}</div>
      </div>
    </nav>

    <div class="sidebar-divider"/>

    <!-- Post parcel -->
    <div class="nav-item secondary" @click="router.push('/post')">
      <PackageSearch :size="18"/>
      <span>Post a parcel</span>
    </div>

    <!-- Spacer -->
    <div style="flex:1"/>

    <!-- User card -->
    <div class="user-card" @click="router.push('/profile')">
      <div class="user-avatar">{{ user.initials }}</div>
      <div class="user-info">
        <div class="user-name">{{ user.name }}</div>
        <div class="user-meta">
          <span class="mono">★ {{ user.rating }}</span> ·
          <span class="mono accent">{{ user.earnings.toLocaleString() }} TND</span>
        </div>
      </div>
      <ChevronRight :size="16" color="var(--ink-4)"/>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Sparkles, Package, Plane, User, Plus, PackageSearch, ChevronRight } from 'lucide-vue-next'
import { useUserStore } from '../stores/user'
import { useTripStore } from '../stores/trip'

const route  = useRoute()
const router = useRouter()
const user   = useUserStore()
const trip   = useTripStore()

const navItems = computed(() => [
  { path: '/match',    label: 'Match',     icon: Sparkles, badge: trip.acceptedParcels.length || null },
  { path: '/pack',     label: 'Pack',      icon: Package },
  { path: '/trip/new', label: 'Trip setup',icon: Plane },
  { path: '/profile',  label: 'Profile',   icon: User },
])
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--surface);
  border-right: 1px solid var(--line-subtle);
  padding: 20px 14px 24px;
  gap: 6px;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px 14px;
  cursor: pointer;
}
.logo-word {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--ink);
}

.trip-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent-ink);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 6px;
}
.trip-pill.inactive { background: var(--paper-2); color: var(--ink-3); }
.trip-date { margin-left: auto; color: var(--ink-3); font-size: 10px; }

.sidebar-nav { display: flex; flex-direction: column; gap: 2px; }

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-2);
  transition: all 120ms;
  position: relative;
}
.nav-item:hover { background: var(--paper-2); }
.nav-item.active { background: var(--accent-soft); color: var(--accent-ink); }
.nav-item.secondary { color: var(--ink-3); }
.nav-badge {
  margin-left: auto;
  min-width: 20px; height: 20px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 10px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}

.sidebar-divider { height: 1px; background: var(--line-subtle); margin: 4px 0; }

.user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 12px;
  cursor: pointer;
  border: 1px solid var(--line-subtle);
  transition: all 120ms;
}
.user-card:hover { background: var(--paper-2); }
.user-avatar {
  width: 36px; height: 36px;
  border-radius: 999px;
  background: linear-gradient(135deg, #FBDCDE, #F29BA0);
  color: #5C1418;
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 700;
  flex-shrink: 0;
}
.user-info { flex: 1; min-width: 0; }
.user-name { font-size: 13px; font-weight: 700; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.user-meta { font-size: 11px; color: var(--ink-3); }
.mono { font-family: var(--font-mono); }
.accent { color: var(--accent); }
</style>
