<script setup lang="ts">
import { ref } from 'vue';

const count = ref(60)
const nameFilter = ref("*")
const pageStart = ref(0)
</script>

<template>
  <header>
    <h1>Priority Dispatch Homework</h1>
    <NuxtPage/>
  </header>
</template>
