<script setup>
import StatusToggle from './StatusToggle.vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove', 'toggle'])
</script>

<template>
  <div class="wish-item">
    <RouterLink :to="{ name: 'place', params: { slug: item.slug } }">
      <strong>{{ item.name }}</strong>
    </RouterLink>
    <span>{{ item.country }}</span>
    <StatusToggle :visited="item.visited" @toggle="emit('toggle')" />
    <button class="btn" @click="emit('remove')">Odstrániť</button>
  </div>
</template>