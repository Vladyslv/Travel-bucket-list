<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
    class="search"
    type="text"
    placeholder="Hľadať miesto..."
    :value="modelValue"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>