<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import {
  Bell,
  ChevronDown,
  Menu,
  MoonStar,
  ShieldCheck,
  Search,
  SunMedium,
  User,
} from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import AppSidebar from '../../components/navigation/AppSidebar.vue'
import GlobalSearchDialog from '../../components/search/GlobalSearchDialog.vue'
import { useAppStore } from '../../stores/app'
import { useThemeStore } from '../../stores/theme'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const themeStore = useThemeStore()
const userMenuRef = ref<HTMLElement | null>(null)
const { sidebarCollapsed, userMenuOpen, permissions, navigationItems } = storeToRefs(appStore)
const { isDark } = storeToRefs(themeStore)

const flatItems = computed(() =>
  navigationItems.value
    .filter((item) => !item.hidden)
    .filter((item) => !item.permission || permissions.value.includes(item.permission))
    .flatMap((item) => {
      const parent = item.to ? [{ label: item.label, to: item.to ?? '' }] : []
      const children =
        item.children
          ?.filter((child) => !child.permission || permissions.value.includes(child.permission))
          .map((child) => ({ label: child.label, to: child.to })) ?? []
      return [...parent, ...children]
    }),
)
const pageTitle = computed(() => flatItems.value.find((item) => item.to === route.path)?.label ?? '控制台')

const handleOutsideClick = (event: MouseEvent) => {
  const target = event.target as Node | null
  if (!target || !userMenuRef.value) return
  if (!userMenuRef.value.contains(target)) {
    appStore.closeUserMenu()
  }
}

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    appStore.closeUserMenu()
  }
  if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || event.key === '/') {
    event.preventDefault()
    appStore.openSearchDialog()
  }
}

const logout = async () => {
  appStore.logout()
  await router.replace('/login')
}

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick)
  document.addEventListener('keydown', handleEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick)
  document.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <div class="admin-shell" :class="{ collapsed: sidebarCollapsed }">
    <AppSidebar :nav-items="navigationItems" />

    <div class="main-shell">
      <header class="topbar align-start">
        <div class="topbar-main">
          <div class="topbar-left">
            <button class="icon-button mobile-only" @click="appStore.toggleMobileNav()">
              <Menu :size="18" />
            </button>
            <div>
              <p class="eyebrow">运营后台</p>
              <h2>{{ pageTitle }}</h2>
            </div>
          </div>

          <div class="topbar-actions">
            <button class="search-trigger" @click="appStore.openSearchDialog()">
              <Search :size="16" />
              <span>搜索页面 / 功能</span>
              <small>Ctrl K</small>
            </button>

            <button class="icon-button" @click="themeStore.toggleTheme()">
              <SunMedium v-if="isDark" :size="18" />
              <MoonStar v-else :size="18" />
            </button>

            <button class="icon-button">
              <Bell :size="18" />
            </button>

            <div ref="userMenuRef" class="user-menu" @mouseenter="appStore.openUserMenu()" @mouseleave="appStore.closeUserMenu()">
              <button class="user-chip" @click="userMenuOpen ? appStore.closeUserMenu() : appStore.openUserMenu()">
                <span>{{ appStore.currentUser.initials }}</span>
                <div>
                  <strong>{{ appStore.currentUser.name }}</strong>
                </div>
                <ChevronDown :size="16" class="user-menu-caret" :class="{ open: userMenuOpen }" />
              </button>

              <div v-if="userMenuOpen" class="user-dropdown">
                <div class="dropdown-group-label">切换身份</div>
                <button class="dropdown-item" :class="{ active: appStore.activeRole === 'admin' }" @click="appStore.switchRole('admin')">
                  <span>超级管理员</span>
                </button>
                <button class="dropdown-item" :class="{ active: appStore.activeRole === 'operator' }" @click="appStore.switchRole('operator')">
                  <span>运营经理</span>
                </button>
                <button class="dropdown-item" :class="{ active: appStore.activeRole === 'service' }" @click="appStore.switchRole('service')">
                  <span>客服专员</span>
                </button>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item">
                  <User :size="16" />
                  <span>个人中心</span>
                </button>
                <button class="dropdown-item danger" @click="logout">
                  <ShieldCheck :size="16" />
                  <span>退出登录</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main class="page-content align-start">
        <RouterView v-slot="{ Component, route: currentRoute }">
          <Transition name="page-slide" mode="out-in">
            <component :is="Component" :key="currentRoute.fullPath" />
          </Transition>
        </RouterView>
      </main>
    </div>

    <GlobalSearchDialog />
  </div>
</template>
