export const adminTabs = ['overview', 'analytics', 'settings', 'pillars', 'team', 'clients', 'projects', 'pricing', 'messages', 'account'] as const
export type AdminTab = typeof adminTabs[number]

export interface AdminSessionUser {
  id: string
  name: string
  email: string
  role: string
}

export function adminTabPath(tab: AdminTab) {
  return tab === 'overview' ? '/internal' : `/internal/${tab}`
}

export function adminLoginDestination(value: unknown) {
  return typeof value === 'string' && (value === '/internal' || adminTabs.some(tab => `/internal/${tab}` === value))
    ? value
    : '/internal'
}
