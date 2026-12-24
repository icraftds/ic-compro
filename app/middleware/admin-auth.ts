import type { AdminSessionUser } from '#shared/admin-routing'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const admin = useState<AdminSessionUser | null>('admin-user', () => null)
  const nuxt = useNuxtApp()

  if (admin.value && import.meta.client && (
    (nuxt.isHydrating && nuxt.payload.serverRendered) ||
    (from.path.startsWith('/internal') && from.path !== '/internal/login')
  )) return

  try {
    const session = await useRequestFetch()<{ user: AdminSessionUser | null }>('/api/auth/me')
    admin.value = session.user
  } catch {
    admin.value = null
  }

  if (!admin.value) {
    return navigateTo({ path: '/internal/login', query: { lanjut: to.path } })
  }
})
