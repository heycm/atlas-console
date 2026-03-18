<template>
  <div class="settings-grid">
    <label v-for="item in items" :key="item.title" class="setting-item">
      <div>
        <strong>{{ item.title }}</strong>
        <p>{{ item.description }}</p>
      </div>
      <input type="checkbox" :checked="item.checked" />
    </label>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: Array<{
    title: string
    description: string
    checked: boolean
  }>
}>()
</script>
