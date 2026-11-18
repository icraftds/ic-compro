import { defineEventHandler, getRouterParam, readBody, createError } from 'h3'
import { requireAdminAuth } from '../../../utils/auth'
import { createCmsCollectionItem } from '../../../utils/db'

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
  const newItem = await createCmsCollectionItem(collection, body || {})

  return {
    success: true,
    item: newItem
  }
})
