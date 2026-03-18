import { defineStore } from 'pinia'
import { mapBackendMenusToNav, type NavItem } from '../config/navigation'
import {
  mockAuthenticate,
  mockSwitchRoleRequest,
  type MockBackendResolvedMenuItem,
  type MockBackendRoute,
} from '../mock/backend'

const STORAGE_KEY = 'atlas-session'

type RoleKey = 'admin' | 'operator' | 'service'

type SessionPayload = {
  token: string
  role: RoleKey
  user: {
    initials: string
    name: string
    role: string
  }
  permissions: string[]
  badgeCounts: Record<string, string>
  backendMenus: MockBackendResolvedMenuItem[]
  backendRoutes: MockBackendRoute[]
}

export const useAppStore = defineStore('app', {
  state: () => ({
    defaultOpenMenus: ['orders', 'settings'] as string[],
    mobileNavOpen: false,
    sidebarCollapsed: false,
    openMenus: ['orders', 'settings'] as string[],
    globalSearch: '',
    searchDialogOpen: false,
    userMenuOpen: false,
    permissions: [] as string[],
    badgeCounts: {} as Record<string, string>,
    backendMenus: [] as MockBackendResolvedMenuItem[],
    backendRoutes: [] as MockBackendRoute[],
    navigationItems: [] as NavItem[],
    activeRole: 'operator' as RoleKey,
    currentUser: {
      initials: '',
      name: '',
      role: '',
    },
    token: '',
    loginError: '',
    authLoading: false,
    isAuthenticated: false,
    initialized: false,
    dynamicRoutesReady: false,
  }),
  getters: {
    availableRoles: () => [
      { key: 'admin', label: '超级管理员' },
      { key: 'operator', label: '运营经理' },
      { key: 'service', label: '客服专员' },
    ],
  },
  actions: {
    applySession(payload: SessionPayload) {
      this.token = payload.token
      this.activeRole = payload.role
      this.permissions = payload.permissions
      this.badgeCounts = payload.badgeCounts
      this.backendMenus = payload.backendMenus
      this.backendRoutes = payload.backendRoutes
      this.navigationItems = mapBackendMenusToNav(payload.backendMenus, payload.badgeCounts)
      this.currentUser = payload.user
      this.isAuthenticated = true
      this.initialized = true
      this.dynamicRoutesReady = false
      this.loginError = ''
      this.resetMenus()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    },
    restoreSession() {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        this.initialized = true
        return
      }

      try {
        const payload = JSON.parse(raw) as SessionPayload
        this.applySession(payload)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
        this.initialized = true
      }
    },
    async loginByPassword(username: string, password: string) {
      this.loginError = ''
      this.authLoading = true
      try {
        const payload = await mockAuthenticate(username, password)
        this.applySession({
          token: payload.token,
          role: payload.role as RoleKey,
          user: {
            initials: payload.user.initials,
            name: payload.user.name,
            role: payload.user.roleLabel,
          },
          permissions: payload.permissions,
          badgeCounts: payload.badgeCounts,
          backendMenus: payload.menus,
          backendRoutes: payload.routes,
        })
        this.authLoading = false
        return true
      } catch (error) {
        this.loginError = error instanceof Error ? error.message : '登录失败'
        this.authLoading = false
        return false
      }
    },
    async switchRole(role: string) {
      this.authLoading = true
      const nextRole = role as RoleKey
      const payload = await mockSwitchRoleRequest(nextRole, this.currentUser.name, this.currentUser.initials)
      this.applySession({
        token: payload.token,
        role: payload.role as RoleKey,
        user: {
          initials: payload.user.initials,
          name: payload.user.name,
          role: payload.user.roleLabel,
        },
        permissions: payload.permissions,
        badgeCounts: payload.badgeCounts,
        backendMenus: payload.menus,
        backendRoutes: payload.routes,
      })
      this.authLoading = false
      this.closeUserMenu()
    },
    logout() {
      this.permissions = []
      this.badgeCounts = {}
      this.backendMenus = []
      this.backendRoutes = []
      this.navigationItems = []
      this.currentUser = { initials: '', name: '', role: '' }
      this.token = ''
      this.loginError = ''
      this.authLoading = false
      this.isAuthenticated = false
       this.initialized = true
      this.dynamicRoutesReady = false
      this.closeUserMenu()
      this.closeSearchDialog()
      localStorage.removeItem(STORAGE_KEY)
    },
    markRoutesReady() {
      this.dynamicRoutesReady = true
    },
    toggleMobileNav() {
      this.mobileNavOpen = !this.mobileNavOpen
    },
    toggleSidebarCollapsed() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    closeMobileNav() {
      this.mobileNavOpen = false
    },
    toggleMenu(key: string) {
      if (this.openMenus.includes(key)) {
        this.openMenus = this.openMenus.filter((item) => item !== key)
        return
      }
      this.openMenus = [...this.openMenus, key]
    },
    closeMenus() {
      this.openMenus = []
    },
    resetMenus() {
      this.openMenus = [...this.defaultOpenMenus]
    },
    setSearch(value: string) {
      this.globalSearch = value
    },
    openSearchDialog() {
      this.searchDialogOpen = true
    },
    closeSearchDialog() {
      this.searchDialogOpen = false
    },
    toggleSearchDialog() {
      this.searchDialogOpen = !this.searchDialogOpen
    },
    openUserMenu() {
      this.userMenuOpen = true
    },
    closeUserMenu() {
      this.userMenuOpen = false
    },
  },
})
