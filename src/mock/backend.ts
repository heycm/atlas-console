export type PermissionKey =
  | 'dashboard:view'
  | 'orders:view'
  | 'orders:list'
  | 'orders:shipping'
  | 'customers:view'
  | 'analytics:view'
  | 'settings:view'
  | 'settings:permissions'
  | 'settings:notifications'

export type RouteKey =
  | 'dashboard'
  | 'orders'
  | 'orders-shipping'
  | 'customers'
  | 'analytics'
  | 'settings'
  | 'settings-permissions'
  | 'settings-notifications'

export type MockBackendRoute = {
  key: RouteKey
  path: string
  name: string
  component: string
  icon?: string
  permission: PermissionKey
  badgeKey?: string
}

export type MockBackendMenuItem = {
  key: string
  routeKey?: RouteKey
  children?: MockBackendMenuItem[]
}

export type MockBackendResolvedMenuItem = {
  path: string
  name: string
  component?: string
  icon?: string
  permission?: string
  badgeKey?: string
  children?: MockBackendResolvedMenuItem[]
}

export type MockBackendUserPayload = {
  token: string
  role: string
  user: {
    initials: string
    name: string
    roleLabel: string
  }
  permissions: string[]
  badgeCounts: Record<string, string>
  routes: MockBackendRoute[]
  menus: MockBackendResolvedMenuItem[]
}

const routeTable: Record<RouteKey, MockBackendRoute> = {
  dashboard: { key: 'dashboard', path: '/dashboard', name: '概览', component: 'dashboard', icon: 'LayoutDashboard', permission: 'dashboard:view' },
  orders: { key: 'orders', path: '/orders', name: '订单列表', component: 'orders', permission: 'orders:list', badgeKey: 'orders' },
  'orders-shipping': { key: 'orders-shipping', path: '/orders/shipping', name: '发货跟踪', component: 'orders-shipping', permission: 'orders:shipping' },
  customers: { key: 'customers', path: '/customers', name: '客户管理', component: 'customers', icon: 'Users', permission: 'customers:view' },
  analytics: { key: 'analytics', path: '/analytics', name: '数据分析', component: 'analytics', icon: 'BarChart3', permission: 'analytics:view' },
  settings: { key: 'settings', path: '/settings', name: '基础设置', component: 'settings', icon: 'Settings', permission: 'settings:view' },
  'settings-permissions': { key: 'settings-permissions', path: '/settings/permissions', name: '权限配置', component: 'settings-permissions', permission: 'settings:permissions' },
  'settings-notifications': { key: 'settings-notifications', path: '/settings/notifications', name: '通知规则', component: 'settings-notifications', permission: 'settings:notifications', badgeKey: 'notifications' },
}

const rolePolicies = {
  admin: {
    label: '超级管理员',
    permissions: ['dashboard:view', 'orders:view', 'orders:list', 'orders:shipping', 'customers:view', 'analytics:view', 'settings:view', 'settings:permissions', 'settings:notifications'] as PermissionKey[],
    menus: [
      { key: 'dashboard', routeKey: 'dashboard' },
      { key: 'orders', children: [{ key: 'orders-list', routeKey: 'orders' }, { key: 'orders-shipping', routeKey: 'orders-shipping' }] },
      { key: 'customers', routeKey: 'customers' },
      { key: 'analytics', routeKey: 'analytics' },
      { key: 'settings', children: [{ key: 'settings-base', routeKey: 'settings' }, { key: 'settings-permissions', routeKey: 'settings-permissions' }, { key: 'settings-notifications', routeKey: 'settings-notifications' }] },
    ] as MockBackendMenuItem[],
  },
  operator: {
    label: '运营经理',
    permissions: ['dashboard:view', 'orders:view', 'orders:list', 'customers:view', 'analytics:view', 'settings:view', 'settings:notifications'] as PermissionKey[],
    menus: [
      { key: 'dashboard', routeKey: 'dashboard' },
      { key: 'orders', children: [{ key: 'orders-list', routeKey: 'orders' }] },
      { key: 'customers', routeKey: 'customers' },
      { key: 'analytics', routeKey: 'analytics' },
      { key: 'settings', children: [{ key: 'settings-notifications', routeKey: 'settings-notifications' }] },
    ] as MockBackendMenuItem[],
  },
  service: {
    label: '客服专员',
    permissions: ['dashboard:view', 'orders:view', 'orders:list', 'customers:view'] as PermissionKey[],
    menus: [
      { key: 'dashboard', routeKey: 'dashboard' },
      { key: 'orders', children: [{ key: 'orders-list', routeKey: 'orders' }] },
      { key: 'customers', routeKey: 'customers' },
    ] as MockBackendMenuItem[],
  },
} as const

const accountTable = {
  admin: {
    username: 'admin',
    password: '123456',
    role: 'admin',
    initials: 'AD',
    name: 'Alex Du',
  },
} as const

const resolveMenuTree = (menus: MockBackendMenuItem[]): MockBackendResolvedMenuItem[] => {
  return menus.map((item) => {
    if (item.routeKey) {
      const route = routeTable[item.routeKey]
      return {
        path: route.path,
        name: route.name,
        component: route.component,
        icon: route.icon,
        permission: route.permission,
        badgeKey: route.badgeKey,
      }
    }

    const children = resolveMenuTree(item.children ?? [])
    const firstChild = children[0]

    return {
      path: firstChild?.path ?? '',
      name: item.key === 'orders' ? '订单中心' : '系统设置',
      icon: item.key === 'orders' ? 'ShoppingCart' : 'Settings',
      permission: item.key === 'orders' ? 'orders:view' : 'settings:view',
      badgeKey: item.key === 'orders' ? 'orders' : 'notifications',
      children,
    }
  })
}

const buildPayload = (role: keyof typeof rolePolicies, user: { initials: string; name: string }): MockBackendUserPayload => {
  const policy = rolePolicies[role]
  return {
    token: `mock-token-${role}`,
    role,
    user: {
      initials: user.initials,
      name: user.name,
      roleLabel: policy.label,
    },
    permissions: [...policy.permissions],
    badgeCounts: {
      orders: role === 'service' ? '8' : '24',
      notifications: role === 'admin' ? '5' : '3',
    },
    routes: Object.values(routeTable).filter((route) => policy.permissions.includes(route.permission)),
    menus: resolveMenuTree(policy.menus),
  }
}

export const mockAuthenticate = async (username: string, password: string): Promise<MockBackendUserPayload> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const account = Object.values(accountTable).find((item) => item.username === username && item.password === password)
      if (!account) {
        reject(new Error('账号或密码错误'))
        return
      }

      resolve(buildPayload(account.role, { initials: account.initials, name: account.name }))
    }, 220)
  })
}

export const mockSwitchRoleRequest = async (role: 'admin' | 'operator' | 'service', userName: string, initials: string): Promise<MockBackendUserPayload> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(buildPayload(role, { name: userName, initials }))
    }, 120)
  })
}
