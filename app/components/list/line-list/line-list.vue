<script setup lang="ts">
  import { useAsyncData } from '#app';

  const props = defineProps({
    count: Number,
    name: String,
    firstrecord: Number
  })

  const url = `./api/v2.0/pokemon?name=${props.name}&count=${props.count}&firstrecord=${props.firstrecord}`

  const { pending, error, data: pokemonData } = await useAsyncData(
    `pokemon_${props.name}_${props.count}_${props.firstrecord}`,
    () => fetch(url)
    .then(
      res => {
       const resdata = res.json()
       console.log(resdata)
       return resdata
      }
    )
    .catch(
      err => {
        console.error(err)
        return [err.message]
      }
    )
  )

</script>

<template>
  <div v-if="pending">Loading product...</div>
  <div v-else-if="error">Error loading product</div>
  <pre v-else>{{ JSON.stringify(pokemonData.data.results, null, 2) }}</pre>
</template>