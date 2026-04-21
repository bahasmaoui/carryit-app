<template>
  <div class="cchip" :class="`cchip--${variant}`" @click="emit('click', $event)">
    <span v-if="dot" class="cchip-dot"/>
    <slot/>
  </div>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'neutral' },
  dot: Boolean,
})
const emit = defineEmits(['click'])
</script>

<style scoped>
.cchip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.005em;
}
.cchip-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
}
.cchip--neutral   { background: var(--paper-2);       color: var(--ink-2); }
.cchip--neutral   .cchip-dot { background: var(--ink-4); }
.cchip--accent    { background: var(--accent-soft);   color: var(--accent-ink); }
.cchip--accent    .cchip-dot { background: var(--accent); }
.cchip--transit   { background: var(--transit-soft);  color: var(--transit); }
.cchip--transit   .cchip-dot { background: var(--transit); }
.cchip--success   { background: var(--success-soft);  color: var(--success); }
.cchip--success   .cchip-dot { background: var(--success); }
.cchip--warn      { background: var(--warning-soft);  color: var(--warning); }
.cchip--warn      .cchip-dot { background: var(--warning); }
.cchip--info      { background: var(--info-soft);     color: var(--info); }
.cchip--info      .cchip-dot { background: var(--info); }
.cchip--danger    { background: var(--danger-soft);   color: var(--danger); }
.cchip--danger    .cchip-dot { background: var(--danger); }
</style>
