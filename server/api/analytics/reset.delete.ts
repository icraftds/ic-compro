import { defineEventHandler } from 'h3'
import { readCmsDb, writeCmsDb, getDefaultSeedData } from '../../utils/db'
import { requireAdminAuth } from '../../utils/auth'

export default defineEventHandler((event) => {
  requireAdminAuth(event)
  const db = readCmsDb()
  const seed = getDefaultSeedData()

  db.analyticsEvents = []
  db.linkCounters = { ...seed.linkCounters }
  db.pageCounters = { ...seed.pageCounters }

  writeCmsDb(db)
  return { ok: true }
})

