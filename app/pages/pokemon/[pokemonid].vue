<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

  const route = useRoute()
  const pokemonId = ref(route.params.pokemonid)

  const pending = ref(true)
  const error = ref()
  const pokemonData = ref()
  const url = ref("")

  const TitleCase = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  const loadPokemon = async() => {
    const href = computed(() => `${document.location.origin}/api/v1.0/pokemon/${pokemonId.value}`).value
    url.value = href
    try {
      const asyncResponse = await $fetch(href) as {
        abilities: any; data: { results: any[] }
  }
      pokemonData.value = {
        ...asyncResponse,
        formattedAbilities: asyncResponse.abilities.map((ability: any) => TitleCase(ability.ability.name) ).join(", "),
        thumbnailSource: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId.value}.png`
      }
    }
    catch(err) {
      error.value = err
    }
    finally {
      pending.value = false
    }
  }

  onMounted(async () => {
    await loadPokemon()
  })

</script>

<template>
  <div v-if="pending">Loading product...</div>
  <div v-else-if="error"><div :title="error.message">Error loading pokemon</div></div>
  <div v-else-if="pokemonData == null">
    No results found
  </div>
  <div v-else>
    <h1>{{ pokemonData.name }}</h1>
    <img :src="pokemonData.thumbnailSource" :alt="pokemonData.name" />
    <div>
    height: {{ pokemonData.height }} - weight: {{ pokemonData.weight }}
    </div>
    <div>
    abilities: {{ pokemonData.formattedAbilities }}
    </div>
  </div>

  <button @click="$router.push('/')">Back to list</button>
  <!-- <pre>
    {{ url }}
    {{ JSON.stringify(pokemonData, null, 2) }}
  </pre> -->
</template>
