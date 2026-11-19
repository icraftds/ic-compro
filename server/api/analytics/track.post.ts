import { defineEventHandler, readBody, getRequestHeader } from 'h3'
import { recordAnalyticsEvent, type AnalyticsEventItem } from '../../utils/db'

function detectDevice(ua: string): 'mobile' | 'desktop' | 'tablet' {
  const lower = ua.toLowerCase()
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(lower)) {
    return 'tablet'
  }
  if (/mobile|iphone|ipod|android.*mobile|windows phone|blackberry|opera mini|iemobile/i.test(lower)) {
    return 'mobile'
  }
  return 'desktop'
}

function detectBrowser(ua: string): string {
  if (/edg\//i.test(ua)) return 'Edge'
  if (/opr\/|opera/i.test(ua)) return 'Opera'
  if (/chrome|crios/i.test(ua)) return 'Chrome'
  if (/firefox|fxios/i.test(ua)) return 'Firefox'
  if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) return 'Safari'
  return 'Web Browser'
}

export default defineEventHandler(async (event) => {
  try {
    let body = await readBody(event)
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body)
      } catch {
        body = {}
      }
    }

    const ua = getRequestHeader(event, 'user-agent') || ''
    const referer = getRequestHeader(event, 'referer') || ''

    const type: 'click' | 'pageview' = body?.type === 'pageview' ? 'pageview' : 'click'
    const sourcePage = String(body?.sourcePage || body?.sourcePath || body?.path || '/').trim().slice(0, 120)
    const label = String(body?.label || body?.targetUrl || sourcePage || 'Unknown').trim().slice(0, 160)
    const targetUrl = String(body?.targetUrl || body?.path || sourcePage || '/').trim().slice(0, 300)
    const category = (body?.category || (type === 'pageview' ? 'page' : 'navigation')) as AnalyticsEventItem['category']
    const key = body?.key ? String(body.key).trim().slice(0, 140) : undefined
    const device = (body?.device === 'mobile' || body?.device === 'tablet' || body?.device === 'desktop')
      ? body.device
      : detectDevice(ua)
    const browser = body?.browser ? String(body.browser).slice(0, 40) : detectBrowser(ua)

    // Ignore admin & internal panel internal traffic
    if (
      sourcePage.startsWith('/internal') ||
      targetUrl.startsWith('/internal') ||
      sourcePage.startsWith('/admin') ||
      targetUrl.startsWith('/admin')
    ) {
      return { ok: true, ignored: true }
    }

    const recorded = await recordAnalyticsEvent({
      type,
      key,
      category,
      label,
      targetUrl,
      sourcePage,
      device,
      browser,
      referrer: String(body?.referrer || referer || '').slice(0, 200)
    })

    return { ok: true, event: recorded }
  } catch (err) {
    console.error('[Analytics Track] Error:', err)
    return { ok: false }
  }
})
