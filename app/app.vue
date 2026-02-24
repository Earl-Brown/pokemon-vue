<script setup lang="ts">
import { ref } from 'vue';
import LineList from '@/components/list/line-list/line-list.vue'
import LineItem from '@/components/list/line-list/line-item.vue'

const count = ref(60)
const nameFilter = ref("*")
const pageStart = ref(0)
</script>

<template>
  <div class="app">
    <h1>Priority Dispatch Homework</h1>
    </div>
    <header>
      <label for="search">Find a pokemon:<input id="search" type="text" v-model="nameFilter" /></label>
      <label for="count">Show:<input id="count" type="number" v-model="count" min="10" max="100"/> results</label>
    </header>
  <div>
    <LineList title="Pokemon List" :count="count" :name="nameFilter" :firstrecord="pageStart">
    </LineList>
  </div>
  <footer>
    <!-- add pagination controls -->
  </footer>
</template>
