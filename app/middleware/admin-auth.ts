export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/internal/login' || to.path === '/admin/login') {
    return
  }

  try {
    const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined
    const res = await $fetch<{ authenticated: boolean }>('/api/auth/me', {
      headers
    })
    if (!res?.authenticated) {
      return navigateTo('/internal/login')
    }
  } catch {
    return navigateTo('/internal/login')
  }
})

