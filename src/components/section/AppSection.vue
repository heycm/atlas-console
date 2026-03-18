<template>
  <section class="app-section" :class="{ 'is-compact': compact }">
    <header v-if="title || eyebrow || $slots.actions" class="app-section-head">
      <div>
        <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
        <h3 v-if="title">{{ title }}</h3>
      </div>
      <div v-if="$slots.actions" class="app-section-actions">
        <slot name="actions" />
      </div>
    </header>
    <slot />
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  eyebrow?: string
  compact?: boolean
}>()
</script>
