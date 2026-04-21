<template>
  <button
    class="cbtn"
    :class="[`cbtn--${variant}`, `cbtn--${size}`, { 'cbtn--disabled': disabled }]"
    :disabled="disabled"
    :style="style"
    @mousedown="onDown"
    @mouseup="onUp"
    @mouseleave="onUp"
    @click="!disabled && emit('click', $event)"
  >
    <slot name="icon"/>
    <slot/>
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  disabled: Boolean,
  style: [String, Object],
})
const emit = defineEmits(['click'])

function onDown(e) { e.currentTarget.style.transform = 'scale(0.97)' }
function onUp(e) { e.currentTarget.style.transform = '' }
</script>

<style scoped>
.cbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  cursor: pointer;
  font-family: var(--font-sans);
  font-weight: 600;
  letter-spacing: -0.01em;
  border-radius: 999px;
  transition: all 160ms var(--ease-out);
  outline: none;
}
.cbtn--sm  { padding: 9px 16px;  font-size: 13px; }
.cbtn--md  { padding: 12px 20px; font-size: 14px; }
.cbtn--lg  { padding: 15px 24px; font-size: 16px; }

.cbtn--primary   { background: var(--accent);      color: #fff;              box-shadow: var(--shadow-accent); }
.cbtn--secondary { background: var(--accent-soft);  color: var(--accent-ink); }
.cbtn--ghost     { background: transparent;         color: var(--ink);        border: 1.5px solid var(--line-strong); }
.cbtn--tertiary  { background: transparent;         color: var(--accent);     padding: 8px 4px; }
.cbtn--danger    { background: var(--danger-soft);  color: var(--danger); }
.cbtn--dark      { background: var(--ink);          color: #fff; }

.cbtn--disabled {
  background: var(--paper-2) !important;
  color: var(--ink-4) !important;
  box-shadow: none !important;
  cursor: not-allowed;
}
</style>
