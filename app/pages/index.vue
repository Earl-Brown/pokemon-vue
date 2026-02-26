<style lang="css">
label {
  padding-right: 0.4em;
  font-size: 1.5em;
  font-weight: 600;
  color: maroon;
}

input[type="text"] {
  max-width: 5rem;
}

input[type="number"] {
  max-width: 2.25rem;
}

.filters {
  display: flex;
  justify-content: center;
  margin-bottom: 1em;
}

.filter {
  margin: 0 1em;
}

a {
  text-decoration: none;
  :hover {
    background-color: bisque;
  }
}

</style>
<script setup lang="ts">
import LineList from '@/components/list/pokemon-list.vue'

const count = defineModel("count", { type: Number, default: 60 })
const nameFilter = defineModel("nameFilter", { type: String, default: "*" })
const pageStart = defineModel("pageStart", { type: Number, default: 0 })

</script>

<template>
  <H1 :title="`${nameFilter} - ${count} results per page starting at ${pageStart}`">Find your favorite pokemon!</H1>
  <div class="filters">

    <div class="filter">

      <label for="search" title="You can use '*' as a placeholder for any number of letters">
        What pokemon are you looking for?
      </label>
      <input id="search" type="text" v-model="nameFilter" />
    </div>
    <div class="filter">
      <label for="count">How many should we show? (max of 100)</label>
      <input id="count" type="number" v-model="count" min="10" max="100" />
    </div>
  </div>
  <div>
    <LineList title="Pokemon List" :count="count" :name="nameFilter" :firstrecord="pageStart">
    </LineList>
  </div>
  <footer>
    <!-- add pagination controls -->
  </footer>
</template>
