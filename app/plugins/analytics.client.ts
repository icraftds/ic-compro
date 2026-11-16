import { sendAnalyticsBeacon } from '../composables/useCms'
import type { AnalyticsEventItem } from '../../server/utils/db'

const PAGE_TITLES: Record<string, string> = {
  '/': 'Beranda Utama 3D & Company Profile',
  '/portal': 'Portal Ekosistem (Linktree)',
  '/portfolio': 'Halaman Portofolio Karya',
  '/pricing': 'Halaman Paket Cloud Hosting',
  '/buyuscoffee': 'Halaman Buy Us Coffee',
  '/about': 'Halaman Tentang Kami'
}

function inferPortalKey(href: string, text: string): { key: string; label: string; category: AnalyticsEventItem['category'] } | null {
  const h = href.toLowerCase()
  const t = text.toLowerCase()

  if (h.includes('gamez')) {
    return { key: 'portal::ic-gamez', label: 'iC-Game Z (EdTech)', category: 'ecosystem' }
  }
  if (h.includes('market')) {
    return { key: 'portal::ic-market', label: 'iC-Market (Marketplace)', category: 'ecosystem' }
  }
  if (h.includes('internship')) {
    return { key: 'portal::ic-internship', label: 'iC-Internship (Program Magang)', category: 'ecosystem' }
  }
  if (h.includes('wa.me') || h.includes('whatsapp') || t.includes('whatsapp')) {
    return { key: 'portal::whatsapp-hotline', label: 'WhatsApp Hotline (Portal)', category: 'whatsapp' }
  }
  if (h.includes('instagram.com') || t.includes('instagram')) {
    return { key: 'portal::instagram', label: 'Instagram @icraft.digital', category: 'social' }
  }
  if (h.includes('tiktok.com') || t.includes('tiktok')) {
    return { key: 'portal::tiktok', label: 'TikTok @icraft.digital', category: 'social' }
  }
  if (h.includes('linkedin.com') || t.includes('linkedin')) {
    return { key: 'portal::linkedin', label: 'LinkedIn iCraft.DS', category: 'social' }
  }
  if (h.startsWith('mailto:') || t.includes('email')) {
    return { key: 'portal::email', label: 'Email Resmi iCraft', category: 'social' }
  }
  if (h === '/' || t.includes('web icraft') || t.includes('buka web')) {
    return { key: 'portal::web-icraft', label: 'Web iCraft Digital Service', category: 'portal' }
  }
  return null
}

function inferCategory(href: string, sourcePage: string, el: HTMLElement): AnalyticsEventItem['category'] {
  const h = href.toLowerCase()
  if (el.closest('#ourClientSheet')) return 'client'
  if (h.includes('wa.me') || h.includes('whatsapp')) return 'whatsapp'
  if (h.includes('gamez') || h.includes('market') || h.includes('internship')) return 'ecosystem'
  if (
    h.includes('instagram.com') ||
    h.includes('tiktok.com') ||
    h.includes('linkedin.com') ||
    h.includes('github.com') ||
    h.startsWith('mailto:')
  ) {
    return 'social'
  }
  if (sourcePage === '/portal') return 'portal'
  if (sourcePage === '/pricing') return 'pricing'
  if (sourcePage === '/portfolio') return 'portfolio'
  return 'navigation'
}

export default defineNuxtPlugin((nuxtApp) => {
  if (typeof window === 'undefined') return

  const router = useRouter()
  let lastTrackedPath = ''

  // 1. Automatic Pageview Tracking
  router.afterEach((to) => {
    const path = to.path || '/'
    if (path.startsWith('/internal') || path.startsWith('/admin')) return
    if (path === lastTrackedPath) return
    lastTrackedPath = path

    const title = PAGE_TITLES[path] || document.title || path
    sendAnalyticsBeacon({
      type: 'pageview',
      category: 'page',
      label: title,
      targetUrl: path,
      sourcePage: path
    })
  })

  // 2. Global Capture Click Listener (Captures every link/CTA tap from /portal or anywhere on web)
  document.addEventListener(
    'click',
    (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const sourcePage = window.location.pathname || '/'
      if (sourcePage.startsWith('/internal') || sourcePage.startsWith('/admin')) return

      const clickable = target.closest('a, [data-track-key], [data-track-label]') as HTMLElement | null
      if (!clickable) return

      const href =
        clickable.getAttribute('href') ||
        clickable.dataset.trackTarget ||
        sourcePage

      if (href.startsWith('/internal') || href.startsWith('/admin')) return

      const explicitKey = clickable.dataset.trackKey
      const explicitLabel = clickable.dataset.trackLabel
      const explicitCategory = clickable.dataset.trackCategory as AnalyticsEventItem['category'] | undefined

      const rawText = (
        explicitLabel ||
        clickable.getAttribute('title') ||
        clickable.getAttribute('aria-label') ||
        clickable.innerText ||
        href
      )
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 100)

      if (sourcePage === '/portal' && !explicitKey) {
        const portalMatch = inferPortalKey(href, rawText)
        if (portalMatch) {
          sendAnalyticsBeacon({
            type: 'click',
            key: portalMatch.key,
            category: portalMatch.category,
            label: portalMatch.label,
            targetUrl: href,
            sourcePage
          })
          return
        }
      }

      const category = explicitCategory || inferCategory(href, sourcePage, clickable)
      const label = explicitLabel || rawText || href

      sendAnalyticsBeacon({
        type: 'click',
        key: explicitKey,
        category,
        label,
        targetUrl: href,
        sourcePage
      })
    },
    { capture: true }
  )
})

