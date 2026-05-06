<template>
  <v-app>
    <div class="app-root" :class="{ 'layout-app': isLoggedIn && !isAdmin, 'layout-admin': isAdmin, 'layout-auth': !isLoggedIn }">

      <!-- Desktop sidebar (logged-in traveler only) -->
      <AppSidebar v-if="isLoggedIn && !isAdmin && showNav" class="app-sidebar"/>

      <!-- Main area -->
      <div class="app-main" :class="{ 'has-sidebar': isLoggedIn && !isAdmin && showNav, 'has-bottom-nav': showBottomNav }">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" :key="$route.path"/>
          </Transition>
        </RouterView>
      </div>

      <!-- Mobile bottom nav -->
      <BottomNav
        v-if="showBottomNav"
        :current="$route.path"
        @change="$router.push($event)"
      />
    </div>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import AppSidebar from './components/AppSidebar.vue'
import BottomNav  from './components/BottomNav.vue'

const route = useRoute()
const auth  = useAuthStore()

const isLoggedIn = computed(() => !!auth.current)
const isAdmin    = computed(() => auth.current?.role === 'admin')
const noNavRoutes = ['/welcome', '/login', '/signup', '/post', '/checkout', '/success']
const showNav     = computed(() => !noNavRoutes.includes(route.path))
const showBottomNav = computed(() => isLoggedIn.value && !isAdmin.value && showNav.value)
</script>

<style>
.app-root {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--paper-2);
  overflow: hidden;
}

/* Auth layout: centered */
.layout-auth {
  align-items: center;
  justify-content: center;
}

/* App layout: full height stack on mobile */
.layout-app { flex-direction: column; }

/* Admin layout */
.layout-admin { flex-direction: row; }

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
  position: relative;
  background: var(--paper);
}

/* Leave room for bottom nav */
.app-main.has-bottom-nav {
  height: calc(100vh - var(--bottom-nav-h));
  max-height: calc(100vh - var(--bottom-nav-h));
}

/* Mobile bottom nav — fixed at bottom */
.v-application .bottom-nav-fixed {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  z-index: 100;
  height: var(--bottom-nav-h);
}

/* Desktop overrides */
@media (min-width: 768px) {
  .layout-app { flex-direction: row; }

  .app-sidebar {
    width: 240px;
    height: 100vh;
    flex-shrink: 0;
  }

  .app-main {
    flex: 1;
    height: 100vh;
    max-height: 100vh;
    overflow-y: auto;
  }
  .app-main.has-bottom-nav {
    height: 100vh;
    max-height: 100vh;
  }
}

/* Transitions */
.fade-enter-active, .fade-leave-active { transition: opacity 150ms; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
