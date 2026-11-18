import { defineEventHandler, readBody, createError } from 'h3'
import { createContactMessage } from '../../utils/db'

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

  const newMessage = await createContactMessage({
    name: body.name,
    email: body.email,
    message: body.message
  })

  return {
    success: true,
    message: newMessage
  }
})
