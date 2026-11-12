import { defineEventHandler, getRouterParam, readBody, createError } from 'h3'
import crypto from 'node:crypto'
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
      statusMessage: `Koleksi '${collection}' tidak valid.`
    })
  }

  const body = await readBody<Record<string, any>>(event)
  const db = readCmsDb()
  const list = db[collection] as Array<Record<string, any>>

  const maxOrder = list.reduce(
    (max, item) => Math.max(max, Number(item.orderIndex ?? item.sortOrder) || 0),
    0
  )

  const newItem: Record<string, any> = {
    ...body,
    id:
      body.id && String(body.id).trim()
        ? String(body.id).trim()
        : `${collection.slice(0, 3)}-${crypto.randomBytes(4).toString('hex')}`,
    isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
    orderIndex: body.orderIndex !== undefined ? Number(body.orderIndex) : maxOrder + 1
  }

  list.push(newItem)
  ;(db as Record<string, any>)[collection] = list
  writeCmsDb(db as CmsDatabase)

  return {
    success: true,
    item: newItem
  }
})
