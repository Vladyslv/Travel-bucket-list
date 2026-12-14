<script setup>
import { useListStore } from '../stores/list'
import WishItem from '../components/WishItem.vue'

const store = useListStore()
</script>

<template>
  <div>
    <h1>Môj zoznam</h1>
    <p>Navštívené: {{ store.visitedCount }} z {{ store.count }}</p>

    <p v-if="store.items.length === 0" class="empty">
      Zoznam je zatiaľ prázdny. Pridaj si nejaké miesto.
    </p>

    <WishItem
      v-for="item in store.items"
      :key="item.slug"
      :item="item"
      @remove="store.removePlace(item.slug)"
      @toggle="store.toggleVisited(item.slug)"
    />
  </div>
</template>