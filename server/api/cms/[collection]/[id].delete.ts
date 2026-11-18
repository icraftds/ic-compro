import { defineEventHandler, getRouterParam, createError } from 'h3'
import { requireAdminAuth } from '../../../utils/auth'
import { deleteCmsCollectionItem } from '../../../utils/db'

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

  const deleted = await deleteCmsCollectionItem(collection, id)
  if (!deleted) {
    throw createError({
      statusCode: 404,
      statusMessage: `Item dengan ID '${id}' tidak ditemukan.`
    })
  }

  return {
    success: true,
    deleted
  }
})

