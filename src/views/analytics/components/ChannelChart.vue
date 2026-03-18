<template>
  <div class="chart-card">
    <div v-for="(bar, index) in bars" :key="index" class="chart-col">
      <div class="chart-bar" :style="{ height: `${bar}%` }"></div>
      <span>0{{ index + 1 }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  bars: number[]
}>()
</script>
