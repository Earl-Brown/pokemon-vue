<script setup lang="ts">
import LineList from '@/components/list/pokemon-list.vue'

const count = defineModel("count", { type: Number, default: 60 })
const nameFilter = defineModel("nameFilter", { type: String, default: "*" })
const pageStart = defineModel("pageStart", { type: Number, default: 0 })

</script>

<template>
  <div>
    <label for="search">
      Find a pokemon:
      <input id="search" type="text" v-model="nameFilter" />
    </label>
    <label for="count">Show:<input id="count" type="number" v-model="count" min="10" max="100"/> results</label>
  </div>
    {{  nameFilter }} - {{ count }} results per page starting at {{ pageStart }}
  <div>
    <LineList title="Pokemon List" :count="count" :name="nameFilter" :firstrecord="pageStart">
    </LineList>
  </div>
  <footer>
    <!-- add pagination controls -->
  </footer>
</template>
