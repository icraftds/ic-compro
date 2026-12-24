import { defineEventHandler, getQuery, setResponseHeader } from 'h3'
import { getPublicCmsSnapshot } from '../../utils/db'
import { requireAdminAuth } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const isAll = query.all === '1' || query.all === 'true'
  if (isAll) {
    setResponseHeader(event, 'Cache-Control', 'private, no-store')
    requireAdminAuth(event)
  }
  return getPublicCmsSnapshot(isAll)
})
