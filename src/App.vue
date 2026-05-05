<template>
  <v-app>
    <div class="app-layout">
      <!-- Desktop sidebar -->
      <AppSidebar v-if="showSidebar" class="app-sidebar"/>

      <!-- Main -->
      <div class="app-main" :class="{ 'with-sidebar': showSidebar, 'with-bottom-nav': showBottomNav }">
        <RouterView v-slot="{ Component }">
          <Transition name="slide" mode="out-in">
            <component :is="Component" :key="$route.path"/>
          </Transition>
        </RouterView>
      </div>

      <!-- Mobile bottom nav -->
      <BottomNav
        v-if="showBottomNav"
        :current="$route.path"
        @change="$router.push($event)"
        class="app-bottom-nav"
      />
    </div>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from './components/AppSidebar.vue'
import BottomNav  from './components/BottomNav.vue'

const route   = useRoute()
const noNav   = ['/onboard', '/post', '/checkout', '/success']
const showNav = computed(() => !noNav.includes(route.path))
const showSidebar   = showNav
const showBottomNav = showNav
</script>

<style>
*, *::before, *::after { box-sizing: border-box; }

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--paper-2);
}

/* Mobile: stack vertically, bottom nav pinned */
.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}
.app-main.with-bottom-nav { padding-bottom: 0; }

.app-bottom-nav {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  z-index: 100;
}

/* Desktop: sidebar on left, content fills right */
@media (min-width: 768px) {
  .app-layout { flex-direction: row; min-height: 100vh; }

  .app-sidebar {
    width: 240px;
    min-height: 100vh;
    position: fixed;
    top: 0; left: 0;
    z-index: 50;
    flex-shrink: 0;
  }

  .app-main {
    margin-left: 240px;
    overflow-y: auto;
    height: 100vh;
    align-items: stretch;
  }
  .app-main.with-bottom-nav { padding-bottom: 0; }

  .app-bottom-nav { display: none !important; }
}

/* Page transitions */
.slide-enter-active, .slide-leave-active { transition: all 180ms var(--ease-out); }
.slide-enter-from { opacity: 0; transform: translateX(16px); }
.slide-leave-to   { opacity: 0; transform: translateX(-16px); }
</style>
