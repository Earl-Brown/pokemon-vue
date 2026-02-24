<script setup lang="ts">
import LineList from '@/components/list/line-list/line-list.vue'
import LineItem from '@/components/list/line-list/line-item.vue'
</script>

<template>
  <div>
    <LineList>
    </LineList>
      <LineItem>Line Item 1</LineItem>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />

  </div>
</template>
