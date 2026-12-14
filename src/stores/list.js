import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useListStore = defineStore('list', () => {
  const saved = localStorage.getItem('bucket-list')
  const items = ref(saved ? JSON.parse(saved) : [])

  const count = computed(() => items.value.length)
  const visitedCount = computed(() => {
    return items.value.filter((item) => item.visited).length
  })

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

  function toggleVisited(slug) {
    const item = items.value.find((item) => item.slug === slug)
    if (item) {
      item.visited = !item.visited
    }
  }

  watch(
    items,
    (newValue) => {
      localStorage.setItem('bucket-list', JSON.stringify(newValue))
    },
    { deep: true }
  )

  return { items, count, visitedCount, isInList, addPlace, removePlace, toggleVisited }
})