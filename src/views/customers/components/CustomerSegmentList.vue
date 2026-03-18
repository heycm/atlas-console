<template>
  <div class="stats-row single-column">
    <article v-for="item in items" :key="item.name" class="stat-block">
      <p class="eyebrow">客户分层</p>
      <h3>{{ item.name }}</h3>
      <strong class="huge-number">{{ item.value }}</strong>
      <p>{{ item.note }}</p>
    </article>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: Array<{
    name: string
    value: string
    note: string
  }>
}>()
</script>
