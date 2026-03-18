<script setup lang="ts">
import { PackageCheck, TrendingUp, WalletCards } from 'lucide-vue-next'
import AppSection from '../../components/section/AppSection.vue'
import DataTable from '../../components/section/DataTable.vue'
import PageIntro from '../../components/section/PageIntro.vue'
import StatBlock from '../../components/section/StatBlock.vue'
import UiBadge from '../../components/ui/UiBadge.vue'
import UiButton from '../../components/ui/UiButton.vue'
import RevenueFigure from './components/RevenueFigure.vue'
import OrderMonitorList from './components/OrderMonitorList.vue'

const campaignColumns = [
  { key: 'name', title: '活动名称', width: '1.5fr', as: 'strong' },
  { key: 'channel', title: '渠道', width: '1fr' },
  { key: 'budget', title: '预算', width: '1fr' },
  { key: 'status', title: '状态', width: 'auto' },
] as const

const metrics = [
  { label: '总交易额', value: '¥ 1,286,430', change: '+18.4% vs 上周', icon: WalletCards },
  { label: '新增订单', value: '2,481', change: '+6.8% vs 上周', icon: PackageCheck },
  { label: '转化率', value: '12.6%', change: '+2.1% vs 上周', icon: TrendingUp },
]

const campaigns = [
  { name: '春季会员回流', channel: '私域触达', budget: '¥ 18,000', status: 'success' },
  { name: '高客单新品首发', channel: '站内推荐', budget: '¥ 24,500', status: 'warning' },
  { name: '沉睡用户激活', channel: '短信召回', budget: '¥ 7,200', status: 'default' },
]

const orders = [
  { id: 'SO-20193', customer: '南栀设计', total: '¥ 12,800', status: '已付款' },
  { id: 'SO-20194', customer: '青沐零售', total: '¥ 8,640', status: '待发货' },
  { id: 'SO-20195', customer: 'Kite Studio', total: '¥ 19,230', status: '风控审核' },
]
</script>

<template>
  <div class="dashboard-grid">
    <PageIntro
      title="黑白极简风格，突出内容本身而不是容器边界。"
      description="用更克制的对比和留白组织后台信息，适合继续扩展数据表格、表单配置和权限控制。"
    >
      <template #badge>
        <UiBadge>运营总览</UiBadge>
      </template>
      <template #actions>
        <UiButton>发布运营计划</UiButton>
        <UiButton variant="secondary">查看周报</UiButton>
      </template>
      <template #aside>
        <RevenueFigure />
      </template>
    </PageIntro>

    <div class="stats-row">
      <StatBlock v-for="metric in metrics" :key="metric.label" v-bind="metric" />
    </div>

    <AppSection title="活动投放进度" eyebrow="重点项目">
      <template #actions>
        <UiButton variant="ghost">管理预算</UiButton>
      </template>

      <DataTable :columns="campaignColumns" :rows="campaigns" row-key="name">
        <template #cell-name="{ value }">
          <strong>{{ value }}</strong>
        </template>
        <template #cell-status="{ value }">
          <UiBadge :variant="value as 'default' | 'success' | 'warning'">{{ value }}</UiBadge>
        </template>
      </DataTable>
    </AppSection>

    <AppSection title="需要关注的订单流转" eyebrow="订单监控" compact>
      <OrderMonitorList :orders="orders" />
    </AppSection>
  </div>
</template>
