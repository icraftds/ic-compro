import { defineEventHandler, getQuery } from 'h3'
import { readCmsDb } from '../../utils/db'
import { getAdminSession } from '../../utils/auth'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const isAll = query.all === '1' || query.all === 'true'
  const db = readCmsDb()

  const getOrder = (item: any) => Number(item.orderIndex ?? item.sortOrder ?? 0)
  const sortByOrder = <T>(arr: T[]) => [...arr].sort((a, b) => getOrder(a) - getOrder(b))

  if (isAll) {
    const session = getAdminSession(event)
    if (session) {
      return {
        settings: db.settings,
        pillars: sortByOrder(db.pillars),
        strengths: sortByOrder(db.strengths),
        team: sortByOrder(db.team),
        clients: sortByOrder(db.clients),
        testimonials: sortByOrder(db.testimonials),
        projects: sortByOrder(db.projects),
        pricing: sortByOrder(db.pricing),
        messages: [...db.messages].sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      }
    }
  }

  const filterActive = <T extends { isActive: boolean }>(arr: T[]) =>
    arr.filter(item => item.isActive !== false).sort((a, b) => getOrder(a) - getOrder(b))

  return {
    settings: db.settings,
    pillars: filterActive(db.pillars),
    strengths: filterActive(db.strengths),
    team: filterActive(db.team),
    clients: filterActive(db.clients),
    testimonials: filterActive(db.testimonials),
    projects: filterActive(db.projects),
    pricing: filterActive(db.pricing)
  }
})
