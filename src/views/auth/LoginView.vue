<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import UiButton from '../../components/ui/UiButton.vue'
import { useAppStore } from '../../stores/app'

const router = useRouter()
const appStore = useAppStore()

const form = reactive({
  username: 'admin',
  password: '123456',
})

const submit = async () => {
  if (appStore.authLoading) return
  const success = await appStore.loginByPassword(form.username, form.password)
  if (success) {
    await router.replace('/')
  }
}
</script>

<template>
  <div class="auth-shell">
    <div class="auth-panel">
      <p class="eyebrow">Mock Auth</p>
      <h1 class="auth-title">账号密码登录</h1>
      <p class="auth-copy">演示账号：`admin`，密码：`123456`。登录后将根据后端返回的 RBAC 数据动态生成菜单、权限与路由。</p>
      <div class="auth-form">
        <label class="auth-field">
          <span>账户</span>
          <input v-model="form.username" type="text" placeholder="请输入账户" />
        </label>
        <label class="auth-field">
          <span>密码</span>
          <input v-model="form.password" type="password" placeholder="请输入密码" @keydown.enter="submit" />
        </label>
        <p v-if="appStore.loginError" class="auth-error">{{ appStore.loginError }}</p>
        <UiButton @click="submit">{{ appStore.authLoading ? '登录中...' : '登录后台' }}</UiButton>
      </div>
    </div>
  </div>
</template>
