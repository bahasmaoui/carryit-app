<template>
  <v-app>
    <div class="stage">
      <PhoneShell>
        <RouterView v-slot="{ Component }">
          <Transition name="slide" mode="out-in">
            <component :is="Component" :key="$route.path"/>
          </Transition>
        </RouterView>
        <BottomNav
          v-if="showNav"
          :current="$route.path"
          @change="$router.push($event)"
        />
      </PhoneShell>
    </div>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PhoneShell from './components/PhoneShell.vue'
import BottomNav  from './components/BottomNav.vue'

const route   = useRoute()
const noNav   = ['/onboard', '/trip/new', '/post', '/checkout', '/success']
const showNav = computed(() => !noNav.includes(route.path))
</script>

<style scoped>
.stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--paper-2);
  padding: 40px 20px;
}

@media (max-width: 480px) {
  .stage { padding: 0; align-items: stretch; }
}
</style>

<style>
.slide-enter-active,
.slide-leave-active { transition: all 200ms var(--ease-out); }
.slide-enter-from   { opacity: 0; transform: translateX(24px); }
.slide-leave-to     { opacity: 0; transform: translateX(-24px); }
</style>
