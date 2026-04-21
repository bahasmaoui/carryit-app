<template>
  <div class="topbar">
    <div class="topbar-leading">
      <slot name="leading"/>
    </div>
    <div class="topbar-center">
      <div v-if="subtitle" class="topbar-subtitle">{{ subtitle }}</div>
      <div v-if="title" class="topbar-title">{{ title }}</div>
    </div>
    <div class="topbar-trailing">
      <slot name="trailing"/>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 20px 12px;
  gap: 12px;
  flex-shrink: 0;
}
.topbar-leading { width: 40px; display: flex; }
.topbar-trailing { width: 40px; display: flex; justify-content: flex-end; }
.topbar-center { flex: 1; text-align: center; }
.topbar-subtitle {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-3);
}
.topbar-title {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ink);
}
</style>
