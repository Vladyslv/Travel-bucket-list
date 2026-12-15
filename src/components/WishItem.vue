<script setup>
import { computed } from 'vue'
import StatusToggle from './StatusToggle.vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove', 'toggle'])

const imageUrl = computed(() => {
  return import.meta.env.BASE_URL + 'images/' + props.item.image
})
</script>

<template>
  <div class="wish-item">
    <RouterLink :to="{ name: 'place', params: { slug: item.slug } }">
      <img class="wish-item__image" :src="imageUrl" :alt="item.name" />
    </RouterLink>

    <div class="wish-item__info">
      <RouterLink :to="{ name: 'place', params: { slug: item.slug } }">
        <strong>{{ item.name }}</strong>
      </RouterLink>
      <span>{{ item.country }}</span>
    </div>

    <StatusToggle :visited="item.visited" @toggle="emit('toggle')" />
    <button class="btn" @click="emit('remove')">Odstrániť</button>
  </div>
</template>