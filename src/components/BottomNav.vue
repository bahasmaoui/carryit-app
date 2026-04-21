<template>
  <div class="bottom-nav">
    <div
      v-for="tab in tabs"
      :key="tab.path"
      class="nav-tab"
      :class="{ active: current === tab.path }"
      @click="emit('change', tab.path)"
    >
      <component :is="tab.icon" :size="22" />
      <span>{{ tab.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { Sparkles, Package, Plane, User } from 'lucide-vue-next'

const tabs = [
  { path: '/match',   label: 'Match',  icon: Sparkles },
  { path: '/pack',    label: 'Pack',   icon: Package },
  { path: '/trip/new',label: 'Trip',   icon: Plane },
  { path: '/profile', label: 'You',    icon: User },
]

defineProps({ current: String })
const emit = defineEmits(['change'])
</script>

<style scoped>
.bottom-nav {
  display: flex;
  justify-content: space-around;
  padding: 10px 12px 24px;
  background: rgba(251,247,246,0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-top: 1px solid var(--line-subtle);
  flex-shrink: 0;
}
.nav-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 6px 10px;
  cursor: pointer;
  color: var(--ink-3);
  transition: color 160ms;
}
.nav-tab.active { color: var(--accent); }
.nav-tab span { font-size: 10px; font-weight: 600; letter-spacing: -0.005em; }
</style>
