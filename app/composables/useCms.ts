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

const DEFAULT_SETTINGS: SiteSettings = {
  brandName: 'icraftds',
  brandSuffix: '.id',
  legalName: 'PT. Nirmala Kreasi Bersama',
  tagline: 'Technology & Digital Innovation',
  foundedDate: '14 Januari 2023',
  foundedYear: '2023',
  city: 'Bandung, Indonesia',
  heroBadge: 'Digital Crafters Studio',
  heroTitleLine1: 'Innovation',
  heroTitleLine2: 'architecture',
  heroDescription:
    'Kami berada di garis depan dalam menyatukan rekayasa perangkat lunak modern, estetika 3D interaktif, dan infrastruktur cloud berkecepatan tinggi.',
  activePartnersLabel: 'Active partners',
  activePartnersStat: '+150',
  card1Badge: 'Perfect Reliability',
  card1Title: 'Arsitektur cloud dengan proteksi total',
  card2Title: 'Integrated Cloud & DevOps',
  card2Desc: 'Otomatisasi deployment instan dan pengelolaan server skala penuh untuk proyek Anda.',
  uptimeStat: '99.9',
  uptimeDesc:
    'Bergabunglah bersama klien kami dalam mendefinisikan ulang masa depan produk digital berkecepatan tinggi.',
  hudSubtitle: 'Crafting The Unseen.',
  projectsStat: '7',
  clientsStat: '5',
  shippedProjectsStat: '+65',
  visionSectionTag: 'Our DNA & Direction',
  visionSectionTitle1: 'Visi &',
  visionSectionTitle2: 'Pilar Komitmen',
  visionSectionSubtitle:
    'Dirancang dengan presisi tinggi, memadukan transparansi kaca berlapis dengan performa perangkat lunak tanpa kompromi.',
  visionBadge: '01 / VISION STATEMENT',
  visionTitle: 'Katalisator Transformasi Digital Masa Depan',
  visionDescription:
    'Menjadi studio teknologi terdepan di Asia Tenggara yang menjembatani imajinasi visual 3D dengan arsitektur perangkat lunak skala enterprise—menciptakan produk yang tidak hanya cepat, tetapi juga tak terlupakan.',
  visionChips: ['Silicon Valley Standard', 'Zero-Latency UI', 'Cloud Native'],
  pillarsBadge: '02 / OUR PILLARS',
  pillarsHeading: 'Enam Pilar iCraft',
  teamSectionTag: 'The Minds Behind iCraft',
  teamSectionTitle1: 'Tim Arsitek',
  teamSectionTitle2: '& Kreator',
  teamSectionSubtitle: 'Kombinasi engineer sistem, desainer produk interaktif, dan spesialis cloud.',
  clientsSheetTitle: 'Dipercaya oleh Mitra & Klien Kami',
  clientsSheetSubtitle:
    'Dari BUMN transportasi terkemuka hingga korporasi dan institusi swasta, kami membangun ekosistem digital berskala enterprise dengan standar tertinggi.',
  portfolioBadge: 'Selected Case Studies',
  portfolioTitleLine1: 'Karya Digital',
  portfolioTitleLine2: 'Ekosistem Web',
  portfolioSubtitle:
    'Berbagai mahakarya aplikasi web, dashboard IoT, dan platform korporasi yang telah kami rancang untuk memajukan bisnis serta riset akademik klien kami.',
  portfolioCategories: ['Semua', 'Korporasi & Instansi', 'Skripsi & Akademik', 'Bisnis & UMKM', 'Startup & IoT'],
  pricingBadge: 'Cloud & Deployment Service',
  pricingTitleLine1: 'Hosting Web',
  pricingTitleLine2: 'Tugas Skripsi',
  pricingSubtitle:
    'Solusi deployment website anti ribet buat mahasiswa & tim. Fokus ke kodingan atau laporan sidang aja, urusan server, domain, & online biar engineer kami yang handle.',
  email: 'icraft.digitals@gmail.com',
  whatsappNumber: '6285174264123',
  whatsappDisplay: '+62 851-7426-4123',
  address: 'Jl. Mitra Sejati Raya C2 No.5, Cinunuk, Kec. Cileunyi, Kab. Bandung, Jawa Barat 40624',
  mapsUrl: 'https://maps.app.goo.gl/k2oQJEFWfAhYGYff7',
  instagramUrl: 'https://www.instagram.com/icraft.ds/',
  githubUrl: 'https://github.com/icraftds',
  linkedinUrl: 'https://www.linkedin.com/in/icraft-digital-service-3328b83b6',
  tiktokUrl: 'https://www.tiktok.com/@icraft.ds',
  gamezUrl: 'https://gamez.icraftds.id',
  marketUrl: 'https://market.icraftds.id',
  internshipUrl: 'https://internship.icraftds.id',
  ctaBadge: 'READY TO COLLABORATE?',
  ctaHeadline: 'Wujudkan Visi Digital Anda Bersama iCraft',
  ctaSubheadline:
    'Mulai dari deployment tugas akhir hingga arsitektur cloud skala perusahaan, tim kami siap membantu Anda.',
  footerBio:
    'Unit teknologi kreatif dan rekayasa perangkat lunak modern yang memadukan pengalaman web 3D interaktif, aplikasi skala enterprise, serta infrastruktur cloud berkecepatan tinggi.',
  companyName: 'iCraft Digital Service',
  brandShort: 'iCraft.DS',
  heroKicker: 'ABOUT ICRAFT STUDIO',
  heroTitleAccent: 'Ekosistem Digital',
  heroLead:
    'Unit teknologi kreatif dan rekayasa perangkat lunak modern yang memadukan pengalaman web 3D interaktif, aplikasi skala enterprise, serta infrastruktur cloud berkecepatan tinggi.',
  stat1Value: '15+',
  stat1Label: 'Proyek Selesai',
  stat2Value: '99.9%',
  stat2Label: 'Uptime Cloud',
  stat3Value: '24/7',
  stat3Label: 'Dukungan Teknis',
  visionP1:
    'Di era di mana kehadiran digital menentukan kredibilitas institusi, kami tidak sekadar membuat situs web atau aplikasi standar. Kami merancang produk digital yang memiliki karakter kuat, interaktivitas presisi, dan performa tinggi di berbagai perangkat.',
  visionP2:
    'Mulai dari platform edukasi interaktif (iC Game-Z), ekosistem pasar digital (iC-Market), hingga penyediaan infrastruktur cloud dan layanan pengembangan kustom—setiap baris kode ditulis untuk skalabilitas jangka panjang.',
  ctaTitle: 'Wujudkan Visi Digital Anda Bersama iCraft',
  ctaDesc:
    'Mulai dari deployment tugas akhir hingga arsitektur cloud skala perusahaan, tim kami siap membantu Anda.',
  phoneDisplay: '+62 851-7426-4123',
  locationShort: 'Bandung, Indonesia',
  buyMeACoffeeUrl: 'https://www.buymeacoffee.com',
  copyrightText: '© 2026 iCraft Digital Service — PT. Nirmala Kreasi Bersama. Seluruh hak cipta dilindungi.'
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

  const settings = computed(() => ({ ...DEFAULT_SETTINGS, ...(data.value?.settings || {}) }))
  const pillars = computed(() => data.value?.pillars || [])
  const strengths = computed(() => data.value?.strengths || [])
  const team = computed(() => data.value?.team || [])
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
