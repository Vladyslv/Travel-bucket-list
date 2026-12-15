<script setup>
import { useListStore } from '../stores/list'

const store = useListStore()
</script>

<template>
  <nav id="nav">
    <RouterLink to="/" active-class="no-active">Domov</RouterLink>
    <RouterLink to="/catalog">Katalóg</RouterLink>
    <RouterLink to="/my-list">Môj zoznam ({{ store.count }})</RouterLink>
  </nav>
</template>