<script setup lang="ts">
import CustomerSegmentList from './components/CustomerSegmentList.vue'

const customers = [
  { name: '高价值客户', value: '248', note: '平均复购周期 18 天' },
  { name: '沉睡客户', value: '1,203', note: '建议发起召回自动化' },
  { name: '新注册用户', value: '582', note: '7 日留存率 41%' },
]
</script>

<template>
  <CustomerSegmentList :items="customers" />
</template>
