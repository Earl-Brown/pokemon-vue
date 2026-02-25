<script setup lang="ts">
import { ref } from 'vue';
import LineList from '@/components/list/line-list.vue'

const count = ref(60)
const nameFilter = ref("*")
const pageStart = ref(0)
</script>

<template>
  <div>Show a pokemon here</div>
</template>
