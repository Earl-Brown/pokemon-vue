<script setup lang="ts">
import { ref } from 'vue';
import LineList from '@/components/list/line-list.vue'

const count = ref(60)
const nameFilter = ref("*")
const pageStart = ref(0)

</script>

<template>

  <label for="search">
    Find a pokemon:
    <input id="search" type="text" v-model="nameFilter" />
  </label>
  <label for="count">Show:<input id="count" type="number" v-model="count" min="10" max="100"/> results</label>
  <div>
    <LineList title="Pokemon List" :count="count" :name="nameFilter" :firstrecord="pageStart">
    </LineList>
  </div>
  <footer>
    <!-- add pagination controls -->
  </footer>
</template>
