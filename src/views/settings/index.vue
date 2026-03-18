<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import UiButton from '../../components/ui/UiButton.vue'
import SettingToggleList from './components/SettingToggleList.vue'

const settingItems = [
  { title: '订单异常通知', description: '订单超时、风控拦截、退款申请时提醒。', checked: true },
  { title: '日报自动发送', description: '每天 09:00 推送给运营和销售负责人。', checked: true },
  { title: '多角色审批', description: '大额优惠券和特殊退款需双人确认。', checked: false },
]
</script>

<template>
  <AppSection title="通知与权限" eyebrow="系统配置">
    <template #actions>
      <UiButton>保存设置</UiButton>
    </template>
    <SettingToggleList :items="settingItems" />
  </AppSection>
</template>
