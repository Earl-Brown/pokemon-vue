<style lang="css">
.poke-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  max-width: 300px;
  margin: auto;
}
.poke-name {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 8px;
}
.poke-image {
  width: 150px;
  height: 150px;
  margin-bottom: 16px;
}
.poke-stats, .poke-abilities {
  font-size: 16px;
  margin-bottom: 8px;
}
</style>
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

const loadPokemon = async () => {
  const href = computed(() => `${document.location.origin}/api/v1.0/pokemon/${pokemonId.value}`).value
  url.value = href
  try {
    const asyncResponse = await $fetch(href) as {
      abilities: any; data: { results: any[] }
    }
    pokemonData.value = {
      ...asyncResponse,
      formattedAbilities: asyncResponse.abilities.map((ability: any) => TitleCase(ability.ability.name)).join(", "),
      thumbnailSource: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId.value}.png`
    }
  }
  catch (err) {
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
  <div v-else-if="error">
    <div :title="error.message">Error loading pokemon</div>
  </div>
  <div v-else-if="pokemonData == null">
    No results found
  </div>
  <div v-else class="poke-card">
    <h1 class="poke-name">{{ pokemonData.name }}</h1>
    <img class="poke-image" :src="pokemonData.thumbnailSource" :alt="pokemonData.name" />
    <div class="poke-stats">
      height: {{ pokemonData.height }} - weight: {{ pokemonData.weight }}
    </div>
    <div class="poke-abilities">
      abilities: {{ pokemonData.formattedAbilities }}
    </div>
  </div>

  <button @click="$router.push('/')">Back to list</button>
  <!-- <pre>
    {{ url }}
    {{ JSON.stringify(pokemonData, null, 2) }}
  </pre> -->
</template>
