<style lang="css" name="list" module src="./list.css" />
<script setup lang="ts">
  import { onMounted, useCssModule } from 'vue';

  interface Props {
    title: string,
    count: number,
    name: string,
    firstrecord: number
  }


  const classes = useCssModule()

  const {name, count, firstrecord} = defineProps<Props>()
  const pending = ref(true)
  const error = ref()
  const pokemonData = ref()
  const url = ref("")

  const doSearch = async() => {
    console.log(`LineList mounted with name=${name}, count=${count}, firstrecord=${firstrecord} at ${document.location.origin}`)

    const href = computed(() => `${document.location.origin}/api/v2.0/pokemon?name=${name}&count=${count}&firstrecord=${firstrecord}`).value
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
  }

  watch(
    () => {
      return [name, count, firstrecord]
    },

    () => {
    doSearch()
  }, { deep: true}
)

  onMounted(async () => {
    await doSearch()
  })

</script>

<template>
  <div :title="`Search for ${name} - ${count} results per page starting at ${firstrecord}`">
    <div v-if="pending">Loading product...</div>
    <div v-else-if="error"><div :title="error.message">Error loading pokemon</div></div>
    <div v-else-if="pokemonData.length === 0">
      No results found
    </div>

    <div :class="classes.pokeList" v-else>
      <div :class="classes.count">
        We found {{ pokemonData.length }} pokemon for you!
      </div>
      <div :class="classes.pokemon" v-for="pokemon in pokemonData" :key="pokemon.id" :title="JSON.stringify(classes, undefined, 2)">
        <a :class="classes['poke-link']" :href="`/pokemon/${pokemon.id}`">
          <div :class="classes.thumbnail"> <img :src="pokemon.thumbnailSource" :alt="`picture of ${pokemon.name}`" /> </div>
          <div :class="classes.name">{{ pokemon.name }}</div>
        </a>
      </div>
    </div>
  </div>
</template>