import type { Component } from 'vue'
import { BarChart3, LayoutDashboard, Settings, ShoppingCart, Users } from 'lucide-vue-next'
import type { MockBackendResolvedMenuItem } from '../mock/backend'

export type NavChild = {
  label: string
  to: string
  badge?: string
  permission?: string
}

export type NavItem = {
  label: string
  icon: Component
  to?: string
  key?: string
  badge?: string
  hidden?: boolean
  permission?: string
  children?: NavChild[]
}

const iconMap: Record<string, Component> = {
  LayoutDashboard,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
}

export const mapBackendMenusToNav = (menus: MockBackendResolvedMenuItem[], badgeCounts: Record<string, string>): NavItem[] =>
  menus.map((item) => ({
    label: item.name,
    icon: iconMap[item.icon ?? 'LayoutDashboard'],
    to: item.component ? item.path : undefined,
    key: item.children?.length ? item.path.replace(/\//g, '') || 'root' : undefined,
    badge: item.badgeKey ? badgeCounts[item.badgeKey] : undefined,
    permission: item.permission,
    children: item.children?.map((child) => ({
      label: child.name,
      to: child.path,
      badge: child.badgeKey ? badgeCounts[child.badgeKey] : undefined,
      permission: child.permission,
    })),
  }))
