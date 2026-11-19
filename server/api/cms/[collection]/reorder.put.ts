import { defineEventHandler, getRouterParam, readBody, createError } from 'h3'
import { requireAdminAuth } from '../../../utils/auth'
import { reorderCmsCollectionItems } from '../../../utils/db'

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

  const items = await reorderCmsCollectionItems(collection, body.ids)

  return {
    success: true,
    items
  }
})
