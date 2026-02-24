<script setup lang="ts">
  import { useAsyncData } from '#app';

  const { params } = useRoute()
  const { data: pokemon, pending, error } = await useAsyncData(
    `product-${params.name}`,
    () => $fetch(`./api/v2.0/pokemon/charmander`),
    {
      watch: [() => params.name],
      lazy: false,
      pick: ['name', 'description']
    }
  )
</script>

<template>
  <div v-if="pending">Loading product...</div>
  <div v-else-if="error">Error loading product</div>
  <div v-else>
    <h1>{{ pokemon.name }}</h1>
  </div>
</template>