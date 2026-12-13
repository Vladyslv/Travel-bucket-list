<script setup>
import { useListStore } from '../stores/list'

const store = useListStore()
</script>

<template>
  <nav id="nav">
    <RouterLink to="/" active-class="no-active">Miesta</RouterLink>
    <RouterLink to="/my-list">Môj zoznam ({{ store.count }})</RouterLink>
  </nav>
</template>