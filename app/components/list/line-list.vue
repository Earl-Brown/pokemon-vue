<style lang="css" name="list" module src="./list.css" />
<script setup lang="ts">
  import { useAsyncData } from '#app';
  import { onMounted, useCssModule } from 'vue';
import type { R } from 'vue-router/dist/router-CWoNjPRp.mjs';

  const classes = useCssModule()

  const props = defineProps({
    title: String,
    count: Number,
    name: String,
    firstrecord: Number
  })

  const {name, count, firstrecord} = props
  const pending = ref(true)
  const error = ref()
  const pokemonData = ref()
  const url = ref("")

  onMounted(async () => {
    console.log(`LineList mounted with name=${name}, count=${count}, firstrecord=${firstrecord} at ${document.location.origin}`)

    const href = `${document.location.origin}/api/v2.0/pokemon?name=${name}&count=${count}&firstrecord=${firstrecord}`
    url.value = href
    try {
      const asyncResponse = await $fetch(href) as { data: { results: any[] } }
      const refinedList = asyncResponse.data.results.map((pokemon: any) => {
        return {
          id: pokemon.id,
          name: pokemon.name,
          thumbnailSource: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`
        }
      })
      console.log(refinedList)

      pokemonData.value = refinedList
    }
    catch(err) {
      error.value = err
    }
    finally {
      pending.value = false
    }
  })

</script>

<template>
  <!-- {{ JSON.stringify(url, null, 2) }}
  <pre>{{ JSON.stringify(pokemonData, null, 2) }}</pre> -->
  <div v-if="pending">Loading product...</div>
  <div v-else-if="error"><div :title="error.message">Error loading pokemon</div></div>
  <div v-else-if="pokemonData.length === 0">
    No results found
  </div>

  <div :class="classes.pokeList" v-else>
    <div :class="classes.pokemon" v-for="pokemon in pokemonData" :key="pokemon.id">
      <a :href="`/pokemon/${pokemon.id}`">
         <div :class="classes.thumbnail"> <img :src="pokemon.thumbnailSource" :alt="`picture of ${pokemon.name}`" /> </div>
         <div :class="classes.name">{{ pokemon.name }}</div>
      </a>
    </div>
  </div>
</template>