<template>
  <div class="order-stack">
    <div v-for="order in orders" :key="order.id" class="order-item">
      <div>
        <strong>{{ order.id }}</strong>
        <p>{{ order.customer }}</p>
      </div>
      <div>
        <strong>{{ order.total }}</strong>
        <p>{{ order.status }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  orders: Array<{
    id: string
    customer: string
    total: string
    status: string
  }>
}>()
</script>
