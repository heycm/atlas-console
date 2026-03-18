<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import NotificationRuleList from './components/NotificationRuleList.vue'

const rules = [
  { name: '订单超时提醒', description: '超过 30 分钟未处理的订单自动提醒。', channel: '站内信' },
  { name: '退款审批通知', description: '高金额退款申请需要提醒审批人。', channel: '企业微信' },
  { name: '日报投递失败', description: '日报发送失败时通知管理员处理。', channel: '邮件' },
]
</script>

<template>
  <AppSection title="通知规则" eyebrow="系统设置">
    <NotificationRuleList :rules="rules" />
  </AppSection>
</template>
