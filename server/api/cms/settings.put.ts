import { defineEventHandler, readBody } from 'h3'
import { requireAdminAuth } from '../../utils/auth'
import { updateSiteSettings, type SiteSettings } from '../../utils/db'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  const body = await readBody<Partial<SiteSettings>>(event)
  const settings = await updateSiteSettings(body || {})

  return {
    success: true,
    settings
  }
})

