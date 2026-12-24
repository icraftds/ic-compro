import { DEFAULT_SETTINGS } from '#shared/cms-settings'
import type {
  SiteSettings,
  PillarItem,
  StrengthItem,
  TeamMemberItem,
  ClientItem,
  TestimonialItem,
  ProjectItem,
  PricingPlanItem,
  ContactMessageItem,
  AnalyticsEventItem
} from '../../server/utils/db'

export interface PublicCmsPayload {
  settings: SiteSettings
  pillars: PillarItem[]
  strengths: StrengthItem[]
  team: TeamMemberItem[]
  clients: ClientItem[]
  testimonials: TestimonialItem[]
  projects: ProjectItem[]
  pricing: PricingPlanItem[]
  messages?: ContactMessageItem[]
}

export function sendAnalyticsBeacon(payload: {
  type: 'click' | 'pageview'
  key?: string
  category?: AnalyticsEventItem['category']
  label: string
  targetUrl: string
  sourcePage?: string
}) {
  if (typeof window === 'undefined') return
  const sourcePage = payload.sourcePage || window.location.pathname || '/'
  if (sourcePage.startsWith('/internal') || sourcePage.startsWith('/admin')) return

  const w = window.innerWidth
  const device: 'mobile' | 'tablet' | 'desktop' = w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop'

  const body = JSON.stringify({
    ...payload,
    sourcePage,
    device,
    referrer: document.referrer || ''
  })

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' })
      navigator.sendBeacon('/api/analytics/track', blob)
      return
    }
  } catch {
    // Fallback to fetch
  }

  fetch('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true
  }).catch(() => {})
}

export const useCms = () => {
  const { data, pending, error, refresh } = useFetch<PublicCmsPayload>('/api/cms', {
    key: 'icraft-cms-public',
    deep: false,
    lazy: true,
    dedupe: 'defer',
    default: () => ({
      settings: DEFAULT_SETTINGS,
      pillars: [],
      strengths: [],
      team: [],
      clients: [],
      testimonials: [],
      projects: [],
      pricing: []
    })
  })

  const settings = computed(() => data.value?.settings ?? DEFAULT_SETTINGS)
  const pillars = computed(() => data.value?.pillars || [])
  const strengths = computed(() => data.value?.strengths || [])
  const team = computed(() => (data.value?.team || []).map(member => ({
    ...member,
    role: member.role === 'Crafter / Member iCraft' ? 'Anggota tim iCraft' : member.role,
    shortRole: member.shortRole === 'Crafter' ? 'Tim iCraft' : member.shortRole
  })))
  const clients = computed(() => data.value?.clients || [])
  const testimonials = computed(() => data.value?.testimonials || [])
  const projects = computed(() => data.value?.projects || [])
  const pricing = computed(() => data.value?.pricing || [])

  const trackClick = (opts: {
    key?: string
    category?: AnalyticsEventItem['category']
    label: string
    targetUrl: string
    sourcePage?: string
  }) => {
    sendAnalyticsBeacon({
      type: 'click',
      ...opts
    })
  }

  return {
    cmsData: data,
    settings,
    pillars,
    strengths,
    team,
    clients,
    testimonials,
    projects,
    pricing,
    pending,
    error,
    refreshCms: refresh,
    trackClick
  }
}
