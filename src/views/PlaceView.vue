<script setup>
import { computed } from 'vue'
import dataPlaces from '../data.json'
import AddToListButton from '../components/AddToListButton.vue'

const props = defineProps({
  slug: {
    type: String,
    required: true
  }
})

const place = computed(() => {
  return dataPlaces.places.find((item) => item.slug === props.slug)
})

const imageUrl = computed(() => {
  if (!place.value) {
    return ''
  }
  return import.meta.env.BASE_URL + 'images/' + place.value.image
})
</script>

<template>
  <div v-if="place">
    <RouterLink to="/catalog">← Späť na katalóg</RouterLink>

    <div class="place-details">
      <img :src="imageUrl" :alt="place.name" />
      <div>
        <h1>{{ place.name }}</h1>
        <p><strong>{{ place.country }}</strong> · {{ place.category }}</p>
        <p>{{ place.description }}</p>
        <AddToListButton :place="place" />
      </div>
    </div>
  </div>
  <p v-else>Miesto sa nenašlo.</p>
</template>