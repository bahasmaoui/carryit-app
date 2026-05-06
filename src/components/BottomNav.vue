<template>
  <nav class="bottom-nav bottom-nav-fixed">
    <div
      v-for="tab in tabs"
      :key="tab.path"
      class="nav-tab"
      :class="{ active: current === tab.path }"
      @click="emit('change', tab.path)"
    >
      <component :is="tab.icon" :size="20"/>
      <span>{{ tab.label }}</span>
    </div>
  </nav>
</template>

<script setup>
import { Sparkles, Package, Plane, User } from 'lucide-vue-next'

const tabs = [
  { path: '/match',    label: 'Match',  icon: Sparkles },
  { path: '/pack',     label: 'Pack',   icon: Package },
  { path: '/trip/new', label: 'Trip',   icon: Plane },
  { path: '/profile',  label: 'You',    icon: User },
]
defineProps({ current: String })
const emit = defineEmits(['change'])
</script>

<style scoped>
.bottom-nav {
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  padding: 10px 4px env(safe-area-inset-bottom, 10px);
  background: rgba(251,247,246,0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-top: 1px solid var(--line-subtle);
}
.nav-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 4px 16px;
  cursor: pointer;
  color: var(--ink-4);
  transition: color 120ms;
  border-radius: 10px;
  min-width: 56px;
}
.nav-tab.active { color: var(--accent); }
.nav-tab span { font-size: 10px; font-weight: 700; letter-spacing: -0.01em; }

/* Hidden on desktop — App.vue only renders it on mobile */
@media (min-width: 768px) {
  .bottom-nav { display: none; }
}
</style>
