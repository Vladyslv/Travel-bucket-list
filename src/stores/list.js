import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useListStore = defineStore('list', () => {
  const items = ref([])

  const count = computed(() => items.value.length)

  function isInList(slug) {
    return items.value.some((item) => item.slug === slug)
  }

  function addPlace(place) {
    if (!isInList(place.slug)) {
      items.value.push({ ...place, visited: false })
    }
  }

  function removePlace(slug) {
    items.value = items.value.filter((item) => item.slug !== slug)
  }

  return { items, count, isInList, addPlace, removePlace }
})