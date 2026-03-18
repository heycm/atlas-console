export const mockRouteAccess = [
  { path: '/dashboard', permission: 'dashboard:view' },
  { path: '/orders', permission: 'orders:list' },
  { path: '/orders/shipping', permission: 'orders:shipping' },
  { path: '/customers', permission: 'customers:view' },
  { path: '/analytics', permission: 'analytics:view' },
  { path: '/settings', permission: 'settings:view' },
  { path: '/settings/permissions', permission: 'settings:permissions' },
  { path: '/settings/notifications', permission: 'settings:notifications' },
] as const
