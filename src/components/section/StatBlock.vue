<template>
  <article class="stat-block">
    <div class="metric-head">
      <p>{{ label }}</p>
      <component :is="icon" :size="18" />
    </div>
    <strong>{{ value }}</strong>
    <span>{{ change }}</span>
  </article>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  label: string
  value: string
  change: string
  icon: Component
}>()
</script>
