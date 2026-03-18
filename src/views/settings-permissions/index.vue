<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import PermissionMatrix from './components/PermissionMatrix.vue'

const permissions = [
  { role: '超级管理员', dataScope: '全部数据', approval: '全部流程', status: '启用' },
  { role: '运营经理', dataScope: '运营相关', approval: '退款 / 活动', status: '启用' },
  { role: '客服专员', dataScope: '客户与订单', approval: '无', status: '启用' },
]
</script>

<template>
  <AppSection title="权限配置" eyebrow="系统设置">
    <PermissionMatrix :items="permissions" />
  </AppSection>
</template>
