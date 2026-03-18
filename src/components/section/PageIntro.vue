<template>
  <section class="hero-panel">
    <div>
      <slot name="badge" />
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>

    <div v-if="$slots.actions" class="hero-actions">
      <slot name="actions" />
    </div>

    <div v-if="$slots.aside" class="hero-figure">
      <slot name="aside" />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>
