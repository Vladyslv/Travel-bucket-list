<script setup>
const props = defineProps({
  slug: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div>
    <h1>Miesto: {{ slug }}</h1>
    <RouterLink to="/">← Späť na zoznam</RouterLink>
  </div>
</template>