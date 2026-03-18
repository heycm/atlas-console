<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useAppStore } from '../../stores/app'

const appStore = useAppStore()
const router = useRouter()
const { globalSearch, searchDialogOpen, permissions, badgeCounts, navigationItems } = storeToRefs(appStore)
const activeIndex = ref(0)

const hasPermission = (permission?: string) => !permission || permissions.value.includes(permission)

const searchItems = computed(() =>
  navigationItems.value
    .filter((item) => !item.hidden && hasPermission(item.permission))
    .flatMap((item) => {
      const topLevel = item.to
        ? [
            {
              label: item.label,
              to: item.to,
              badge: item.badge,
            },
          ]
        : []

      const children =
        item.children
          ?.filter((child) => hasPermission(child.permission))
          .map((child) => ({
            label: `${item.label} / ${child.label}`,
            to: child.to,
            badge: child.badge,
          })) ?? []

      return [...topLevel, ...children]
    })
    .map((item) => ({
      ...item,
      badge:
        item.to === '/orders'
          ? badgeCounts.value.orders
          : item.to === '/settings/notifications'
            ? badgeCounts.value.notifications
            : item.badge,
    }))
    .filter((item) => item.label.toLowerCase().includes(globalSearch.value.trim().toLowerCase())),
)

watch(searchDialogOpen, (value) => {
  if (value) activeIndex.value = 0
})

watch(globalSearch, () => {
  activeIndex.value = 0
})

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    appStore.closeSearchDialog()
    return
  }

  if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || event.key === '/') {
    const target = event.target as HTMLElement | null
    if (target && ['INPUT', 'TEXTAREA'].includes(target.tagName) && searchDialogOpen.value) return
    event.preventDefault()
    appStore.openSearchDialog()
    return
  }

  if (!searchDialogOpen.value) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (!searchItems.value.length) return
    activeIndex.value = (activeIndex.value + 1) % searchItems.value.length
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!searchItems.value.length) return
    activeIndex.value = (activeIndex.value - 1 + searchItems.value.length) % searchItems.value.length
  }

  if (event.key === 'Enter') {
    event.preventDefault()
    const target = searchItems.value[activeIndex.value]
    if (!target) return
    router.push(target.to)
    appStore.closeSearchDialog()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade-scale">
      <div v-if="searchDialogOpen" class="search-dialog-backdrop" @click="appStore.closeSearchDialog()">
        <div class="search-dialog" @click.stop>
          <label class="search-dialog-input">
            <Search :size="16" />
            <input
              :value="globalSearch"
              type="text"
              autofocus
              placeholder="搜索页面、菜单、功能"
              @input="appStore.setSearch(($event.target as HTMLInputElement).value)"
            />
          </label>

          <div class="search-results">
            <RouterLink
              v-for="(item, index) in searchItems"
              :key="item.to"
              :to="item.to"
              class="search-result-item"
              :class="{ active: index === activeIndex }"
              @mouseenter="activeIndex = index"
              @click="appStore.closeSearchDialog()"
            >
              <span>{{ item.label }}</span>
              <span v-if="item.badge" class="nav-badge">{{ item.badge }}</span>
            </RouterLink>

            <div v-if="searchItems.length === 0" class="search-empty">没有匹配结果</div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
