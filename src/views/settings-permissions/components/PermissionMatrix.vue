<template>
  <DataTable :columns="columns" :rows="items" row-key="role">
    <template #cell-role="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </DataTable>
</template>

<script setup lang="ts">
import DataTable from '../../../components/section/DataTable.vue'

const columns = [
  { key: 'role', title: '角色', width: '1.2fr', as: 'strong' },
  { key: 'dataScope', title: '数据权限', width: '1fr' },
  { key: 'approval', title: '审批权限', width: '1fr' },
  { key: 'status', title: '状态', width: '1fr' },
] as const

defineProps<{
  items: Array<{
    role: string
    dataScope: string
    approval: string
    status: string
  }>
}>()
</script>
