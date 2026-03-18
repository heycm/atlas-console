<template>
  <span class="ui-badge" :class="variant">
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'success' | 'warning' | 'danger'
  }>(),
  {
    variant: 'default',
  },
)
</script>
