import { defineEventHandler } from 'h3'
import { getAnalyticsSnapshot } from '../../utils/db'
import { requireAdminAuth } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)
  const db = await getAnalyticsSnapshot()

  const linkCounters = db.linkCounters || {}
  const pageCounters = db.pageCounters || {}
  const events = Array.isArray(db.analyticsEvents) ? db.analyticsEvents : []

  const linkList = Object.values(linkCounters).sort((a, b) => b.totalClicks - a.totalClicks)
  const pageList = Object.values(pageCounters).sort((a, b) => b.totalViews - a.totalViews)

  const totalClicks = linkList.reduce((acc, item) => acc + (item.totalClicks || 0), 0)
  const totalPageViews = pageList.reduce((acc, item) => acc + (item.totalViews || 0), 0)

  const portalClicks = linkList
    .filter(item => item.sourcePage === '/portal')
    .reduce((acc, item) => acc + (item.totalClicks || 0), 0)
  const portalPageViews = pageCounters['/portal']?.totalViews || 0

  const mobileClicks = linkList.reduce((acc, item) => acc + (item.mobileClicks || 0), 0)
  const desktopClicks = linkList.reduce((acc, item) => acc + (item.desktopClicks || 0), 0)
  const tabletClicks = linkList.reduce((acc, item) => acc + (item.tabletClicks || 0), 0)

  const mobileViews = pageList.reduce((acc, item) => acc + (item.mobileViews || 0), 0)
  const desktopViews = pageList.reduce((acc, item) => acc + (item.desktopViews || 0), 0)
  const tabletViews = pageList.reduce((acc, item) => acc + (item.tabletViews || 0), 0)

  // Today's date string (YYYY-MM-DD in local/UTC+7)
  const now = new Date()
  const toDateKey = (iso: string) => {
    try {
      const d = new Date(iso)
      // Shift +7h for WIB
      const wib = new Date(d.getTime() + 7 * 60 * 60 * 1000)
      return wib.toISOString().slice(0, 10)
    } catch {
      return ''
    }
  }
  const todayKey = toDateKey(now.toISOString())

  let todayClicks = 0
  let todayPageViews = 0

  // Build 7-day trend map
  const dayKeys: string[] = []
  const dayMap: Record<string, { date: string; label: string; clicks: number; pageviews: number }> = {}
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    const key = toDateKey(d.toISOString())
    const label = d.toLocaleDateString('id-ID', { weekday: 'short', day: '2-digit', month: 'short' })
    dayKeys.push(key)
    dayMap[key] = { date: key, label, clicks: 0, pageviews: 0 }
  }

  for (const evt of events) {
    const k = toDateKey(evt.createdAt)
    if (k === todayKey) {
      if (evt.type === 'click') todayClicks += 1
      else if (evt.type === 'pageview') todayPageViews += 1
    }
    const bucket = dayMap[k]
    if (bucket) {
      if (evt.type === 'click') bucket.clicks += 1
      else if (evt.type === 'pageview') bucket.pageviews += 1
    }
  }

  const dailyTrend = dayKeys.map(k => dayMap[k]!)

  return {
    summary: {
      totalClicks,
      totalPageViews,
      portalClicks,
      portalPageViews,
      todayClicks,
      todayPageViews,
      mobileClicks,
      desktopClicks,
      tabletClicks,
      mobileViews,
      desktopViews,
      tabletViews
    },
    linkStats: linkList.map(item => ({
      ...item,
      clicks: item.totalClicks || 0,
      sourcePath: item.sourcePage || '/',
      sharePercent: totalClicks > 0 ? Math.round((item.totalClicks / totalClicks) * 1000) / 10 : 0
    })),
    pageStats: pageList.map(item => ({
      ...item,
      title: (item as any).label || item.title || item.path,
      views: item.totalViews || 0,
      sharePercent: totalPageViews > 0 ? Math.round((item.totalViews / totalPageViews) * 1000) / 10 : 0
    })),
    dailyTrend: dailyTrend.map(d => ({
      ...d,
      views: d.pageviews || 0
    })),
    recentEvents: events.slice(0, 150).map(ev => ({
      ...ev,
      sourcePath: ev.sourcePage || '/'
    }))
  }
})
