export const mockRoles = {
  admin: {
    label: '超级管理员',
    permissions: [
      'dashboard:view',
      'orders:view',
      'orders:list',
      'orders:shipping',
      'customers:view',
      'analytics:view',
      'settings:view',
      'settings:permissions',
      'settings:notifications',
    ],
  },
  operator: {
    label: '运营经理',
    permissions: [
      'dashboard:view',
      'orders:view',
      'orders:list',
      'customers:view',
      'analytics:view',
      'settings:view',
      'settings:notifications',
    ],
  },
  service: {
    label: '客服专员',
    permissions: ['dashboard:view', 'orders:view', 'orders:list', 'customers:view'],
  },
} as const

export const mockBadgeCounts = {
  orders: '24',
  notifications: '3',
}
