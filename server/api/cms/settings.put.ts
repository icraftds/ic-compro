import { defineEventHandler, readBody } from 'h3'
import { requireAdminAuth } from '../../utils/auth'
import { readCmsDb, writeCmsDb, type SiteSettings } from '../../utils/db'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  const body = await readBody<Partial<SiteSettings>>(event)
  const db = readCmsDb()

  db.settings = {
    ...db.settings,
    ...body
  }

  writeCmsDb(db)
  return {
    success: true,
    settings: db.settings
  }
})

