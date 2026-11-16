import { defineEventHandler, getRouterParam, readBody, createError } from 'h3'
import { requireAdminAuth } from '../../../utils/auth'
import { readCmsDb, writeCmsDb, type CmsDatabase } from '../../../utils/db'

type CollectionKey = 'pillars' | 'strengths' | 'team' | 'clients' | 'testimonials' | 'projects' | 'pricing'

const ALLOWED_COLLECTIONS: CollectionKey[] = [
  'pillars',
  'strengths',
  'team',
  'clients',
  'testimonials',
  'projects',
  'pricing'
]

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  const collection = getRouterParam(event, 'collection') as CollectionKey

  if (!ALLOWED_COLLECTIONS.includes(collection)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Koleksi tidak valid untuk pengurutan.'
    })
  }

  const body = await readBody<{ ids: string[] }>(event)
  if (!Array.isArray(body?.ids)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Daftar ID wajib berupa array.'
    })
  }

  const db = readCmsDb()
  const list = db[collection] as Array<Record<string, any>>

  body.ids.forEach((id, idx) => {
    const item = list.find(entry => entry.id === id)
    if (item) {
      item.orderIndex = idx + 1
      item.sortOrder = idx + 1
    }
  })

  list.sort((a, b) => Number(a.orderIndex ?? a.sortOrder ?? 0) - Number(b.orderIndex ?? b.sortOrder ?? 0))
  ;(db as Record<string, any>)[collection] = list
  writeCmsDb(db as CmsDatabase)

  return {
    success: true,
    items: list
  }
})
