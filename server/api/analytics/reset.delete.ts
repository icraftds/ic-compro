import { defineEventHandler } from 'h3'
import { resetAnalyticsSnapshot } from '../../utils/db'
import { requireAdminAuth } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  await resetAnalyticsSnapshot()
  return { ok: true }
})

