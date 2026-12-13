<script setup>
import { computed } from 'vue'
import { useListStore } from '../stores/list'

const props = defineProps({
  place: {
    type: Object,
    required: true
  }
})

const store = useListStore()

const inList = computed(() => {
  return store.isInList(props.place.slug)
})

function toggle() {
  if (inList.value) {
    store.removePlace(props.place.slug)
  } else {
    store.addPlace(props.place)
  }
}
</script>

<template>
  <button class="btn" @click="toggle">
    {{ inList ? 'Odstrániť zo zoznamu' : 'Pridať do zoznamu' }}
  </button>
</template>