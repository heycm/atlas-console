<template>
  <section class="ui-card" :class="variant">
    <slot />
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'soft' | 'accent'
  }>(),
  {
    variant: 'default',
  },
)
</script>
