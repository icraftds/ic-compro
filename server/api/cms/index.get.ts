import { defineEventHandler, getQuery } from 'h3'
import { getPublicCmsSnapshot } from '../../utils/db'
import { getAdminSession } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const isAll = query.all === '1' || query.all === 'true'
  const includeAll = Boolean(isAll && getAdminSession(event))
  return getPublicCmsSnapshot(includeAll)
})
