import { defineEventHandler, readBody, createError } from 'h3'
import crypto from 'node:crypto'
import { readCmsDb, writeCmsDb, type ContactMessageItem } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    name?: string
    email?: string
    company?: string
    service?: string
    message?: string
  }>(event)

  if (!body?.name?.trim() || !body?.email?.trim() || !body?.message?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Nama, email, dan pesan wajib diisi.'
    })
  }

  const db = readCmsDb()
  const newMessage: ContactMessageItem = {
    id: `msg-${crypto.randomBytes(4).toString('hex')}`,
    name: body.name.trim(),
    email: body.email.trim(),
    message: body.message.trim(),
    status: 'unread',
    createdAt: new Date().toISOString()
  }

  db.messages.unshift(newMessage)
  writeCmsDb(db)

  return {
    success: true,
    message: newMessage
  }
})
