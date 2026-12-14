<script setup>
const props = defineProps({
  visited: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle'])
</script>

<template>
  <button class="status" :class="{ visited: visited }" @click="emit('toggle')">
    {{ visited ? 'Navštívené ✓' : 'Chcem navštíviť' }}
  </button>
</template>