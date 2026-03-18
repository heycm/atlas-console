<template>
  <DataTable :columns="columns" :rows="items" row-key="no">
    <template #cell-no="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </DataTable>
</template>

<script setup lang="ts">
import DataTable from '../../../components/section/DataTable.vue'

const columns = [
  { key: 'no', title: '运单号', width: '1.1fr', as: 'strong' },
  { key: 'carrier', title: '承运商', width: '1fr' },
  { key: 'status', title: '当前状态', width: '1fr' },
  { key: 'eta', title: '预计送达', width: '1fr' },
] as const

defineProps<{
  items: Array<{
    no: string
    carrier: string
    status: string
    eta: string
  }>
}>()
</script>
