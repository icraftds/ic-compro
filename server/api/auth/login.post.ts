import { defineEventHandler, readBody, createError } from 'h3'
import { verifyAdminCredentials, createSessionToken, setAdminSessionCookie } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string; password?: string }>(event)
  if (!body?.email || !body?.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email dan password wajib diisi.'
    })
  }

  const user = await verifyAdminCredentials(body.email, body.password)
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Email atau password salah.'
    })
  }

  const token = createSessionToken(user)
  setAdminSessionCookie(event, token)

  return {
    success: true,
    user: {
      id: user.userId,
      email: user.email,
      name: user.name,
      role: user.role
    }
  }
})
