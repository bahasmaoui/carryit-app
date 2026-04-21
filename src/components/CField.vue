<template>
  <div class="cfield">
    <div v-if="label" class="cfield-label">{{ label }}</div>
    <div class="cfield-wrap" :class="{ focused, errored: !!error }">
      <div v-if="$slots.prefix" class="cfield-affix cfield-prefix">
        <slot name="prefix"/>
      </div>
      <input
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        class="cfield-input"
        :style="{ paddingLeft: $slots.prefix ? 0 : undefined, paddingRight: $slots.suffix ? 0 : undefined }"
        @input="emit('update:modelValue', $event.target.value)"
        @focus="focused = true"
        @blur="focused = false"
      />
      <div v-if="$slots.suffix" class="cfield-affix cfield-suffix">
        <slot name="suffix"/>
      </div>
    </div>
    <div v-if="error || help" class="cfield-help" :class="{ 'cfield-help--error': !!error }">
      {{ error || help }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  label: String,
  modelValue: String,
  placeholder: String,
  type: { type: String, default: 'text' },
  error: String,
  help: String,
})
const emit = defineEmits(['update:modelValue'])
const focused = ref(false)
</script>

<style scoped>
.cfield { display: grid; gap: 6px; }
.cfield-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--ink-2);
  letter-spacing: -0.01em;
}
.cfield-wrap {
  display: flex;
  align-items: center;
  padding: 0 14px;
  border-radius: 12px;
  border: 1.5px solid var(--line);
  background: var(--surface);
  transition: all 160ms var(--ease-out);
}
.cfield-wrap.focused {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(229,72,77,0.15);
}
.cfield-wrap.errored { border-color: var(--danger); }
.cfield-input {
  flex: 1;
  border: 0;
  outline: none;
  background: transparent;
  padding: 13px 0;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--ink);
}
.cfield-input::placeholder { color: var(--ink-4); }
.cfield-affix { color: var(--ink-3); display: flex; align-items: center; }
.cfield-prefix { margin-right: 10px; }
.cfield-suffix { margin-left: 10px; }
.cfield-help { font-size: 11px; color: var(--ink-3); }
.cfield-help--error { color: var(--danger); }
</style>
