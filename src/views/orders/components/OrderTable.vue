<template>
  <DataTable :columns="columns" :rows="tableRows" row-key="no">
    <template #cell-no="{ value }">
      <strong>{{ value }}</strong>
    </template>
    <template #cell-amountStatus="{ row }">
      <div class="inline-end">
        <span>{{ row.amount }}</span>
        <UiBadge :variant="row.status as 'default' | 'success' | 'warning' | 'danger'">{{ row.status }}</UiBadge>
      </div>
    </template>
  </DataTable>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import DataTable from '../../../components/section/DataTable.vue'
import UiBadge from '../../../components/ui/UiBadge.vue'

const columns = [
  { key: 'no', title: '订单号', width: '1.2fr', as: 'strong' },
  { key: 'customer', title: '客户', width: '1fr' },
  { key: 'channel', title: '来源', width: '1fr' },
  { key: 'amountStatus', title: '金额 / 状态', width: '1.1fr' },
] as const

const props = defineProps<{
  orders: Array<{
    no: string
    customer: string
    amount: string
    channel: string
    status: 'default' | 'success' | 'warning' | 'danger'
  }>
}>()

const tableRows = computed(() =>
  props.orders.map((order) => ({
    ...order,
    amountStatus: order.amount,
  })),
)
</script>
