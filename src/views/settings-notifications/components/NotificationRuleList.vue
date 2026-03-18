<template>
  <div class="settings-grid">
    <article v-for="rule in rules" :key="rule.name" class="setting-item">
      <div>
        <strong>{{ rule.name }}</strong>
        <p>{{ rule.description }}</p>
      </div>
      <span>{{ rule.channel }}</span>
    </article>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  rules: Array<{
    name: string
    description: string
    channel: string
  }>
}>()
</script>
