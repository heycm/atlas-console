<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import { ChevronDown, ChevronLeft, ChevronRight, Circle, X } from 'lucide-vue-next'
import type { NavItem } from '../../config/navigation'
import { useAppStore } from '../../stores/app'

const props = defineProps<{
  navItems: NavItem[]
}>()

const appStore = useAppStore()
const { mobileNavOpen, sidebarCollapsed, openMenus, permissions, badgeCounts } = storeToRefs(appStore)
const sidebarRef = ref<HTMLElement | null>(null)
const tooltipState = ref({ visible: false, label: '', top: 0, left: 0 })

const visibleNavItems = computed(() =>
  props.navItems
    .filter((item) => !item.hidden)
    .filter((item) => !item.permission || permissions.value.includes(item.permission))
    .map((item) => ({
      ...item,
      badge:
        item.key === 'orders'
          ? badgeCounts.value.orders
          : item.key === 'settings'
            ? badgeCounts.value.notifications
            : item.badge,
      children: item.children
        ?.filter((child) => !child.permission || permissions.value.includes(child.permission))
        .map((child) => ({
          ...child,
          badge:
            child.to === '/orders'
              ? badgeCounts.value.orders
              : child.to === '/settings/notifications'
                ? badgeCounts.value.notifications
                : child.badge,
        })),
    })),
)

const isMenuOpen = (key: string) => openMenus.value.includes(key)

const showTooltip = (event: MouseEvent, label: string) => {
  if (!sidebarCollapsed.value) return
  const element = event.currentTarget as HTMLElement | null
  if (!element) return
  const rect = element.getBoundingClientRect()
  tooltipState.value = {
    visible: true,
    label,
    top: rect.top + rect.height / 2,
    left: rect.right + 12,
  }
}

const hideTooltip = () => {
  tooltipState.value.visible = false
}

const handleOutsideClick = (event: MouseEvent) => {
  const target = event.target as Node | null
  if (!target || !sidebarRef.value) return
  if (!sidebarRef.value.contains(target)) {
    appStore.closeMobileNav()
  }
}

const handleEscape = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    appStore.closeMobileNav()
    hideTooltip()
  }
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
  <aside ref="sidebarRef" class="sidebar" :class="{ open: mobileNavOpen }">
    <div class="brand-block">
      <div class="brand-mark"><Circle :size="16" fill="currentColor" /></div>
      <div v-if="!sidebarCollapsed">
        <p class="eyebrow">Minimal Admin</p>
        <h1>Atlas Console</h1>
      </div>
      <button class="icon-button mobile-only" @click="appStore.closeMobileNav()">
        <X :size="18" />
      </button>
    </div>

    <nav class="nav-list">
      <template v-for="item in visibleNavItems" :key="item.label">
        <template v-if="item.children && item.key">
          <button
            class="nav-item nav-toggle"
            :class="{ active: isMenuOpen(item.key) }"
            @click="appStore.toggleMenu(item.key)"
            @mouseenter="showTooltip($event, item.label)"
            @mouseleave="hideTooltip"
          >
            <span class="nav-item-main">
              <component :is="item.icon" :size="18" />
              <span v-if="!sidebarCollapsed">{{ item.label }}</span>
            </span>
            <span v-if="!sidebarCollapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
            <ChevronDown
              v-if="!sidebarCollapsed"
              :size="16"
              class="nav-caret"
              :class="{ open: isMenuOpen(item.key) }"
            />
          </button>

          <Transition name="submenu-collapse">
            <div v-if="isMenuOpen(item.key) && !sidebarCollapsed" class="nav-submenu">
              <RouterLink
                v-for="child in item.children"
                :key="child.label"
                :to="child.to"
                class="nav-subitem"
                @click="appStore.closeMobileNav()"
              >
                <span>{{ child.label }}</span>
                <span v-if="child.badge" class="nav-badge small">{{ child.badge }}</span>
              </RouterLink>
            </div>
          </Transition>
        </template>

        <RouterLink
          v-else-if="item.to"
          :to="item.to!"
          class="nav-item"
          @click="appStore.closeMobileNav()"
          @mouseenter="showTooltip($event, item.label)"
          @mouseleave="hideTooltip"
        >
          <span class="nav-item-main">
            <component :is="item.icon" :size="18" />
            <span v-if="!sidebarCollapsed">{{ item.label }}</span>
          </span>
          <span v-if="!sidebarCollapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
        </RouterLink>
      </template>
    </nav>

    <button class="sidebar-bottom-toggle desktop-only" @click="appStore.toggleSidebarCollapsed()">
      <ChevronLeft v-if="!sidebarCollapsed" :size="18" />
      <ChevronRight v-else :size="18" />
      <span v-if="!sidebarCollapsed">收起菜单</span>
    </button>
  </aside>

  <Teleport to="body">
    <div
      v-if="tooltipState.visible"
      class="floating-nav-tooltip"
      :style="{ top: `${tooltipState.top}px`, left: `${tooltipState.left}px`, zIndex: '2147483647' }"
    >
      {{ tooltipState.label }}
    </div>
  </Teleport>
</template>
