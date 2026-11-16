import { defineEventHandler } from 'h3'
import { getAdminSession } from '../../utils/auth'

export default defineEventHandler((event) => {
  const session = getAdminSession(event)
  if (!session) {
    return {
      authenticated: false,
      user: null
    }
  }
  return {
    authenticated: true,
    user: {
      id: session.userId,
      email: session.email,
      name: session.name,
      role: session.role
    }
  }
})
