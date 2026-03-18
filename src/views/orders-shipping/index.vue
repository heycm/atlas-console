<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import ShipmentBoard from './components/ShipmentBoard.vue'

const shipments = [
  { no: 'YT-882191', carrier: '顺丰速运', status: '运输中', eta: '今天 18:00' },
  { no: 'YT-882192', carrier: '京东物流', status: '已揽件', eta: '明天 12:00' },
  { no: 'YT-882193', carrier: '中通快递', status: '派送中', eta: '今天 20:30' },
]
</script>

<template>
  <AppSection title="发货跟踪" eyebrow="订单中心">
    <ShipmentBoard :items="shipments" />
  </AppSection>
</template>
