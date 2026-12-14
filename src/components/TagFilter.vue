<script setup>
const props = defineProps({
  categories: {
    type: Array,
    required: true
  },
  selected: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['select'])
</script>

<template>
  <div class="filters">
    <button
      class="filter-btn"
      :class="{ active: selected === '' }"
      @click="emit('select', '')"
    >
      Všetky
    </button>
    <button
      v-for="category in categories"
      :key="category"
      class="filter-btn"
      :class="{ active: selected === category }"
      @click="emit('select', category)"
    >
      {{ category }}
    </button>
  </div>
</template>