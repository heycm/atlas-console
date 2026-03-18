import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import AdminLayout from './views/layout/AdminLayout.vue'
import LoginView from './views/auth/LoginView.vue'
import ForbiddenView from './views/system/ForbiddenView.vue'
import NotFoundView from './views/system/NotFoundView.vue'
import { useAppStore } from './stores/app'

const viewModules = {
  dashboard: () => import('./views/dashboard/index.vue'),
  orders: () => import('./views/orders/index.vue'),
  'orders-shipping': () => import('./views/orders-shipping/index.vue'),
  customers: () => import('./views/customers/index.vue'),
  analytics: () => import('./views/analytics/index.vue'),
  settings: () => import('./views/settings/index.vue'),
  'settings-permissions': () => import('./views/settings-permissions/index.vue'),
  'settings-notifications': () => import('./views/settings-notifications/index.vue'),
}

const staticRoutes: RouteRecordRaw[] = [
  { path: '/login', name: 'login', component: LoginView },
  { path: '/403', name: 'forbidden', component: ForbiddenView },
  { path: '/404', name: 'not-found-page', component: NotFoundView },
  {
    path: '/',
    name: 'root',
    component: AdminLayout,
    children: [],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]

const router = createRouter({
  history: createWebHistory(),
  routes: staticRoutes,
})

const dynamicRouteNames = new Set<string>()

const getDefaultPath = (appStore: ReturnType<typeof useAppStore>) => {
  const dashboard = appStore.backendRoutes.find((route) => route.path === '/dashboard')
  if (dashboard && appStore.permissions.includes(dashboard.permission)) {
    return '/dashboard'
  }

  const firstAllowed = appStore.backendRoutes.find((route) => appStore.permissions.includes(route.permission))
  return firstAllowed?.path ?? '/403'
}

const buildRoutesFromMenus = (menus: ReturnType<typeof useAppStore>['backendMenus']): RouteRecordRaw[] => {
  const routes: RouteRecordRaw[] = []

  const walk = (items: typeof menus) => {
    items.forEach((item) => {
      if (item.component && viewModules[item.component as keyof typeof viewModules]) {
        routes.push({
          path: item.path.replace(/^\//, ''),
          name: item.path,
          component: viewModules[item.component as keyof typeof viewModules],
          meta: {
            permission: item.permission,
          },
        })
      }
      if (item.children?.length) {
        walk(item.children)
      }
    })
  }

  walk(menus)
  return routes
}

export const resetDynamicRoutes = () => {
  dynamicRouteNames.forEach((name) => {
    if (router.hasRoute(name)) {
      router.removeRoute(name)
    }
  })
  dynamicRouteNames.clear()
}

export const ensureDynamicRoutes = () => {
  const appStore = useAppStore()
  if (!appStore.isAuthenticated || appStore.dynamicRoutesReady) return

  resetDynamicRoutes()

  const routes = buildRoutesFromMenus(appStore.backendMenus)
  routes.forEach((route) => {
    router.addRoute('root', route)
    dynamicRouteNames.add(String(route.name))
  })

  if (!router.hasRoute('root-redirect')) {
    router.addRoute('root', {
      path: '',
      name: 'root-redirect',
      redirect: getDefaultPath(appStore),
    })
  }

  appStore.markRoutesReady()
}

router.beforeEach((to) => {
  const appStore = useAppStore()

  if (!appStore.initialized) {
    appStore.restoreSession()
  }

  if (to.path === '/login') {
    if (appStore.isAuthenticated) {
      ensureDynamicRoutes()
      return getDefaultPath(appStore)
    }
    return true
  }

  if (!appStore.isAuthenticated) {
    return '/login'
  }

  ensureDynamicRoutes()

  if (to.path === '/') {
    return getDefaultPath(appStore)
  }

  if (to.name === 'not-found') {
    const resolved = router.resolve(to.fullPath)
    if (resolved.name && resolved.name !== 'not-found') {
      return to.fullPath
    }
    return '/404'
  }

  if (to.path === '/403' || to.path === '/404') return true

  const permission = to.meta.permission as string | undefined
  if (!permission) return true
  if (appStore.permissions.includes(permission)) return true

  return '/403'
})

export default router
