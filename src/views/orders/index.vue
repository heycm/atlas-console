<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import OrderTable from './components/OrderTable.vue'

const orderList = [
  { no: 'OD-9842', customer: 'BlueLake', amount: '¥ 16,400', channel: '小程序', status: 'success' },
  { no: 'OD-9843', customer: 'Hoop Lab', amount: '¥ 5,280', channel: '官网', status: 'warning' },
  { no: 'OD-9844', customer: 'Monica Xu', amount: '¥ 2,960', channel: '企微', status: 'default' },
  { no: 'OD-9845', customer: 'Studio 09', amount: '¥ 11,500', channel: '分销', status: 'danger' },
] as const
</script>

<template>
  <AppSection title="近 24 小时订单状态" eyebrow="订单列表">
    <OrderTable :orders="[...orderList]" />
  </AppSection>
</template>
