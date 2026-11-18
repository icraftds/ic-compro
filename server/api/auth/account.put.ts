import { defineEventHandler, readBody, createError } from 'h3'
import { requireAdminAuth, createSessionToken, setAdminSessionCookie } from '../../utils/auth'
import { findAdminUserByIdOrEmail, updateAdminUserAccount, hashPasswordWithSalt } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const session = requireAdminAuth(event)
  const body = await readBody<{
    name?: string
    email?: string
    currentPassword?: string
    newPassword?: string
  }>(event)

  const admin = await findAdminUserByIdOrEmail(session.userId, session.email)
  if (!admin) {
    throw createError({ statusCode: 404, statusMessage: 'Akun admin tidak ditemukan.' })
  }

  const patch: Record<string, any> = {}

  if (body.newPassword) {
    if (!body.currentPassword) {
      throw createError({ statusCode: 400, statusMessage: 'Password saat ini wajib diisi.' })
    }
    const check = hashPasswordWithSalt(body.currentPassword, admin.salt)
    if (check.hash !== admin.passwordHash) {
      throw createError({ statusCode: 400, statusMessage: 'Password saat ini tidak sesuai.' })
    }
    if (body.newPassword.length < 6) {
      throw createError({ statusCode: 400, statusMessage: 'Password baru minimal 6 karakter.' })
    }
    const updatedCreds = hashPasswordWithSalt(body.newPassword)
    patch.passwordHash = updatedCreds.hash
    patch.salt = updatedCreds.salt
  }

  if (body.name && body.name.trim()) {
    patch.name = body.name.trim()
  }
  if (body.email && body.email.trim()) {
    patch.email = body.email.trim().toLowerCase()
  }

  const updatedAdmin = (await updateAdminUserAccount(admin.id, patch)) || admin

  const updatedPayload = {
    userId: updatedAdmin.id,
    email: updatedAdmin.email,
    name: updatedAdmin.name,
    role: updatedAdmin.role
  }
  const newToken = createSessionToken(updatedPayload)
  setAdminSessionCookie(event, newToken)

  return {
    success: true,
    user: {
      id: updatedAdmin.id,
      email: updatedAdmin.email,
      name: updatedAdmin.name,
      role: updatedAdmin.role
    }
  }
})
