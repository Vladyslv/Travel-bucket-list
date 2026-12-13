<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove'])
</script>

<template>
  <div class="wish-item">
    <RouterLink :to="{ name: 'place', params: { slug: item.slug } }">
      <strong>{{ item.name }}</strong>
    </RouterLink>
    <span>{{ item.country }}</span>
    <button class="btn" @click="emit('remove')">Odstrániť</button>
  </div>
</template>