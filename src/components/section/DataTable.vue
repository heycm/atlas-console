<template>
  <div class="list-table">
    <div class="table-row table-head" :style="gridStyle">
      <span v-for="column in columns" :key="column.key">{{ column.title }}</span>
    </div>

    <template v-if="rows.length">
      <div v-for="(row, rowIndex) in rows" :key="getRowKey(row, rowIndex)" class="table-row" :style="gridStyle">
        <template v-for="column in columns" :key="column.key">
          <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]" :column="column" :row-index="rowIndex">
            <component :is="column.as ?? 'span'">{{ row[column.key] }}</component>
          </slot>
        </template>
      </div>
    </template>

    <div v-else class="table-empty">
      <slot name="empty">暂无数据</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type RowValue = string | number | boolean | null | undefined

export type DataTableColumn<Row extends Record<string, RowValue>> = {
  key: keyof Row & string
  title: string
  width?: string
  as?: 'span' | 'strong' | 'div'
}

const props = defineProps<{
  columns: readonly DataTableColumn<Record<string, RowValue>>[]
  rows: Record<string, RowValue>[]
  rowKey?: string
}>()

const gridStyle = computed(() => ({
  gridTemplateColumns: props.columns.map((column) => column.width ?? 'minmax(0, 1fr)').join(' '),
}))

const getRowKey = (row: Record<string, RowValue>, rowIndex: number) => {
  if (props.rowKey && row[props.rowKey] != null) {
    return String(row[props.rowKey])
  }
  return `${rowIndex}`
}
</script>
