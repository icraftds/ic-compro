import { defineEventHandler, readBody, createError } from 'h3'
import { requireAdminAuth, createSessionToken, setAdminSessionCookie } from '../../utils/auth'
import { readCmsDb, writeCmsDb, hashPasswordWithSalt } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const session = requireAdminAuth(event)
  const body = await readBody<{
    name?: string
    email?: string
    currentPassword?: string
    newPassword?: string
  }>(event)

  const db = readCmsDb()
  const adminIndex = db.adminUsers.findIndex(a => a.id === session.userId || a.email === session.email)
  if (adminIndex === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Akun admin tidak ditemukan.' })
  }

  const admin = db.adminUsers[adminIndex]!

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
    admin.passwordHash = updatedCreds.hash
    admin.salt = updatedCreds.salt
  }

  if (body.name && body.name.trim()) {
    admin.name = body.name.trim()
  }
  if (body.email && body.email.trim()) {
    admin.email = body.email.trim().toLowerCase()
  }
  admin.updatedAt = new Date().toISOString()

  writeCmsDb(db)

  const updatedPayload = {
    userId: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role
  }
  const newToken = createSessionToken(updatedPayload)
  setAdminSessionCookie(event, newToken)

  return {
    success: true,
    user: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role
    }
  }
})
