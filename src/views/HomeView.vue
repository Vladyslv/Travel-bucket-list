<script setup>
import dataPlaces from '../data.json'
import PlaceCard from '../components/PlaceCard.vue'

const featuredSlugs = ['santorini', 'prague', 'lofoten', 'high-tatras']

const featuredPlaces = dataPlaces.places.filter((place) => {
  return featuredSlugs.includes(place.slug)
})
</script>

<template>
  <div>
    <section class="hero">
      <h1>Zostav si zoznam vysnívaných ciest</h1>
      <p>Objav zaujímavé miesta, pridaj ich do svojho zoznamu a označ tie, ktoré si už navštívil.</p>
      <RouterLink to="/catalog" class="btn-primary">Preskúmať katalóg</RouterLink>
    </section>

    <section>
      <h2 class="section-title">Odporúčané miesta</h2>
      <div class="places">
        <PlaceCard v-for="place in featuredPlaces" :key="place.id" :place="place" />
      </div>
      <div class="center">
        <RouterLink to="/catalog" class="btn-primary">Zobraziť všetky miesta →</RouterLink>
      </div>
    </section>

    <section>
      <h2 class="section-title">Ako to funguje</h2>
      <div class="steps">
        <div class="step">
          <span class="step__number">1</span>
          <h3>Vyber miesto</h3>
          <p>Prezeraj katalóg, hľadaj podľa názvu alebo filtruj podľa kategórie.</p>
        </div>
        <div class="step">
          <span class="step__number">2</span>
          <h3>Pridaj do zoznamu</h3>
          <p>Ulož si miesta, ktoré chceš vidieť. Zoznam sa uloží vo tvojom prehliadači.</p>
        </div>
        <div class="step">
          <span class="step__number">3</span>
          <h3>Označ ako navštívené</h3>
          <p>Po výlete odškrtni miesto a sleduj, koľko cieľov si už splnil.</p>
        </div>
      </div>
    </section>
  </div>
</template>