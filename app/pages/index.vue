<style lang="css">
label {
  padding-right: 1em;
}
</style>
<script setup lang="ts">
import LineList from '@/components/list/pokemon-list.vue'

const count = defineModel("count", { type: Number, default: 60 })
const nameFilter = defineModel("nameFilter", { type: String, default: "*" })
const pageStart = defineModel("pageStart", { type: Number, default: 0 })

</script>

<template>
  <div :title="`${nameFilter} - ${count} results per page starting at ${pageStart}`">Find your favorite pokemon!</div>
  <div>
    <label for="search">
      Enter pokemon name:
    </label>
    <input id="search" type="text" v-model="nameFilter" />
  </div>
  <div>
    <label for="count">How many should we show? (max of 100)</label>
    <input id="count" type="number" v-model="count" min="10" max="100" />
  </div>
  <div>
    <LineList title="Pokemon List" :count="count" :name="nameFilter" :firstrecord="pageStart">
    </LineList>
  </div>
  <footer>
    <!-- add pagination controls -->
  </footer>
</template>
