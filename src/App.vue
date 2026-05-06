<template>
  <div class="app-shell" :class="shellClass">

    <!-- Desktop sidebar — traveler only, desktop only -->
    <AppSidebar v-if="isTraveler && showNav" class="app-sidebar"/>

    <!-- Main scrollable area -->
    <div class="app-main" :class="{ 'has-bnav': showBottomNav }">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" :key="$route.path"/>
        </Transition>
      </RouterView>
    </div>

    <!-- Mobile bottom nav — traveler only -->
    <BottomNav
      v-if="showBottomNav"
      :current="$route.path"
      @change="$router.push($event)"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import AppSidebar from './components/AppSidebar.vue'
import BottomNav  from './components/BottomNav.vue'

const route = useRoute()
const auth  = useAuthStore()

const isTraveler = computed(() => auth.isLogged && !auth.isAdmin)
const noNavPaths = ['/welcome', '/login', '/signup', '/post', '/checkout', '/success']
const showNav    = computed(() => !noNavPaths.includes(route.path))
const showBottomNav = computed(() => isTraveler.value && showNav.value)

const shellClass = computed(() => {
  if (!auth.isLogged) return 'mode-auth'
  if (auth.isAdmin)   return 'mode-admin'
  return 'mode-app'
})
</script>

<style>
/* ─── Shell ────────────────────────────────── */
.app-shell {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: var(--paper-2);
  overflow: hidden;
}

/* Auth: vertical scroll, centered column */
.app-shell.mode-auth {
  overflow-y: auto;
  align-items: center;
}
.app-shell.mode-auth .app-main {
  width: 100%;
  max-width: 480px;
  flex: 1;
  overflow: visible;
  display: block;
}

/* Traveler app */
.app-shell.mode-app {
  flex-direction: column;
}
.app-main {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  background: var(--paper);
  position: relative;
}
.app-main.has-bnav {
  /* content stops above bottom nav — nav is flex sibling, not fixed */
}

/* Bottom nav — flex sibling, no position: fixed needed */
.app-shell .bottom-nav-fixed {
  flex-shrink: 0;
  height: var(--bottom-nav-h);
  z-index: 50;
}

/* Admin — full screen, AdminDashboard handles its own layout */
.app-shell.mode-admin {
  overflow: hidden;
}
.app-shell.mode-admin .app-main {
  flex: 1;
  overflow: hidden;
  background: transparent;
}

/* ─── Desktop ≥ 768px ──────────────────────── */
@media (min-width: 768px) {
  .app-shell.mode-app {
    flex-direction: row;
  }
  .app-sidebar {
    width: 240px;
    flex-shrink: 0;
    height: 100%;
    overflow-y: auto;
  }
  .app-main {
    height: 100%;
  }
}

/* ─── Transitions ──────────────────────────── */
.fade-enter-active, .fade-leave-active { transition: opacity 120ms ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
