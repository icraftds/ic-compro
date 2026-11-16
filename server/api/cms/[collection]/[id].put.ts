import { defineEventHandler, getRouterParam, readBody, createError } from 'h3'
import { requireAdminAuth } from '../../../utils/auth'
import { readCmsDb, writeCmsDb, type CmsDatabase } from '../../../utils/db'

type CollectionKey = 'pillars' | 'strengths' | 'team' | 'clients' | 'testimonials' | 'projects' | 'pricing' | 'messages'

const ALLOWED_COLLECTIONS: CollectionKey[] = [
  'pillars',
  'strengths',
  'team',
  'clients',
  'testimonials',
  'projects',
  'pricing',
  'messages'
]

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  const collection = getRouterParam(event, 'collection') as CollectionKey
  const id = getRouterParam(event, 'id')

  if (!ALLOWED_COLLECTIONS.includes(collection) || !id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Parameter koleksi atau ID tidak valid.'
    })
  }

  const body = await readBody<Record<string, any>>(event)
  const db = readCmsDb()
  const list = db[collection] as Array<Record<string, any>>
  const index = list.findIndex(item => item.id === id)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: `Item dengan ID '${id}' tidak ditemukan pada '${collection}'.`
    })
  }

  const updatedItem = {
    ...list[index],
    ...body,
    id // Ensure ID cannot be accidentally overwritten
  }

  list[index] = updatedItem
  ;(db as Record<string, any>)[collection] = list
  writeCmsDb(db as CmsDatabase)

  return {
    success: true,
    item: updatedItem
  }
})

