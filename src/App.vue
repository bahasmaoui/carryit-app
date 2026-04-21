<template>
  <v-app>
    <div class="stage">
      <!-- sidebar nav -->
      <div class="sidebar">
        <div class="sidebar-brand">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#E5484D"/>
            <path d="M8 12l8-4 8 4v8l-8 4-8-4z" stroke="#fff" stroke-width="1.5" fill="none" stroke-linejoin="round"/>
            <path d="M16 16v8M8 12l8 4 8-4" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>
          <div class="sidebar-wordmark">Carry<span style="color:var(--accent)">It</span></div>
        </div>
        <div class="sidebar-label">Traveler app · v1</div>
        <div class="sidebar-tagline">Set your route, swipe parcels going your way, and pack them in.</div>

        <div class="nav-list">
          <button
            v-for="s in allScreens"
            :key="s.id"
            class="nav-item"
            :class="{ active: current === s.id }"
            @click="current = s.id"
          >
            <span class="nav-num">{{ s.num }}</span>
            {{ s.label }}
          </button>
        </div>

        <div class="screen-mono">{{ currentScreen?.label }}</div>
      </div>

      <!-- phone -->
      <PhoneShell>
        <component
          :is="currentScreen?.component"
          @login="current = 'trip'"
          @next="current = 'match'"
          @back="current = prev"
          @tab="(t) => current = t"
          @done="current = 'match'"
          style="flex:1;display:flex;flex-direction:column;overflow:hidden"
        />
        <BottomNav
          v-if="showNav"
          :current="current"
          @change="current = $event"
        />
      </PhoneShell>
    </div>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import PhoneShell from './components/PhoneShell.vue'
import BottomNav  from './components/BottomNav.vue'
import LoginScreen      from './screens/LoginScreen.vue'
import TripSetupScreen  from './screens/TripSetupScreen.vue'
import MatchScreen      from './screens/MatchScreen.vue'
import PackScreen       from './screens/PackScreen.vue'
import ProfileScreen    from './screens/ProfileScreen.vue'
import PostParcelFlow   from './screens/PostParcelFlow.vue'

const current = ref('login')

const allScreens = [
  { id: 'login',   num: '01', label: 'Login',        component: LoginScreen },
  { id: 'trip',    num: '02', label: 'Trip setup',    component: TripSetupScreen },
  { id: 'match',   num: '03', label: 'Swipe match',   component: MatchScreen },
  { id: 'pack',    num: '04', label: 'Pack it',       component: PackScreen },
  { id: 'profile', num: '05', label: 'Profile',       component: ProfileScreen },
  { id: 'post',    num: '06', label: 'Post a parcel', component: PostParcelFlow },
]

const currentScreen = computed(() => allScreens.find(s => s.id === current.value))
const showNav       = computed(() => !['login', 'post'].includes(current.value))
const prev          = computed(() => {
  const i = allScreens.findIndex(s => s.id === current.value)
  return i > 0 ? allScreens[i - 1].id : 'login'
})
</script>

<style scoped>
.stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  padding: 40px 20px;
  background: var(--paper-2);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 240px;
}
.sidebar-brand { display: flex; align-items: center; gap: 10px; }
.sidebar-wordmark { font-size: 22px; font-weight: 800; letter-spacing: -0.03em; color: var(--ink); }
.sidebar-label {
  font-size: 10px; font-weight: 600;
  letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--ink-3);
}
.sidebar-tagline { font-size: 13px; color: var(--ink-3); line-height: 1.55; }

.nav-list { display: flex; flex-direction: column; gap: 4px; }
.nav-item {
  display: flex; align-items: center; gap: 10px;
  padding: 8px 12px; border-radius: 8px;
  background: none; border: none; cursor: pointer;
  font-family: var(--font-sans); font-size: 13px; font-weight: 600;
  color: var(--ink-2); text-align: left;
  transition: all 160ms;
}
.nav-item:hover { background: var(--line-subtle); }
.nav-item.active { background: var(--ink); color: #fff; }
.nav-num { font-family: var(--font-mono); font-size: 11px; opacity: 0.5; }

.screen-mono { font-family: var(--font-mono); font-size: 11px; color: var(--ink-3); }

@media (max-width: 700px) {
  .stage { flex-direction: column; padding: 20px 0; gap: 24px; }
  .sidebar { padding: 0 20px; max-width: 100%; }
  .nav-list { flex-direction: row; flex-wrap: wrap; }
}
</style>
