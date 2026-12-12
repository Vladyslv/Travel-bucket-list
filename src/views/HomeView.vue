<script setup>
import dataPlaces from '../data.json'
import PlaceCard from '../components/PlaceCard.vue'

const places = dataPlaces.places
</script>

<template>
  <div>
    <h1>Kam sa chceš vydať?</h1>
    <div class="places">
      <PlaceCard v-for="place in places" :key="place.id" :place="place" />
    </div>
  </div>
</template>