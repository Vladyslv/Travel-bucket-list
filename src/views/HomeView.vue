<script setup>
import { ref, computed } from 'vue'
import dataPlaces from '../data.json'
import PlaceCard from '../components/PlaceCard.vue'
import SearchBar from '../components/SearchBar.vue'
import TagFilter from '../components/TagFilter.vue'

const places = dataPlaces.places
const categories = [...new Set(places.map((place) => place.category))]

const search = ref('')
const selectedCategory = ref('')

const filteredPlaces = computed(() => {
  return places.filter((place) => {
    const matchesName = place.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesCategory =
      selectedCategory.value === '' || place.category === selectedCategory.value
    return matchesName && matchesCategory
  })
})
</script>

<template>
  <div>
    <h1>Kam sa chceš vydať?</h1>

    <SearchBar v-model="search" />
    <TagFilter
      :categories="categories"
      :selected="selectedCategory"
      @select="selectedCategory = $event"
    />

    <p v-if="filteredPlaces.length === 0" class="empty">Nič sa nenašlo.</p>

    <div class="places">
      <PlaceCard v-for="place in filteredPlaces" :key="place.id" :place="place" />
    </div>
  </div>
</template>