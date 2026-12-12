<script setup>
import { computed } from 'vue'

const props = defineProps({
  place: {
    type: Object,
    required: true
  }
})

const imageUrl = computed(() => {
  return import.meta.env.BASE_URL + 'images/' + props.place.image
})
</script>

<template>
  <RouterLink class="card" :to="{ name: 'place', params: { slug: place.slug } }">
    <img :src="imageUrl" :alt="place.name" />
    <div class="card__body">
      <h3>{{ place.name }}</h3>
      <p class="card__country">{{ place.country }}</p>
      <span class="card__tag">{{ place.category }}</span>
    </div>
  </RouterLink>
</template>