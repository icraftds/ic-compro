/// <reference types="node" />
import { DEFAULT_SETTINGS, resolveSiteSettings } from '../../shared/cms-settings'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

export interface AdminUser {
  id: string
  email: string
  name: string
  role: string
  passwordHash: string
  salt: string
  updatedAt: string
}

export interface SiteSettings {
  // Brand & Legal
  brandName: string
  brandSuffix: string
  legalName: string
  tagline: string
  foundedDate: string
  foundedYear: string
  city: string
  // Hero & About Stage
  heroBadge: string
  heroTitleLine1: string
  heroTitleLine2: string
  heroDescription: string
  activePartnersLabel: string
  activePartnersStat: string
  card1Badge: string
  card1Title: string
  card1Desc?: string
  card2Title: string
  card2Desc: string
  uptimeStat: string
  uptimeDesc: string
  // HUD Stats
  hudSubtitle: string
  projectsStat: string
  clientsStat: string
  shippedProjectsStat: string
  // Vision Section
  visionSectionTag: string
  visionSectionTitle1: string
  visionSectionTitle2: string
  visionSectionSubtitle: string
  visionBadge: string
  visionTitle: string
  visionDescription: string
  visionChips: string[]
  pillarsBadge: string
  pillarsHeading: string
  // Team Header
  teamSectionTag: string
  teamSectionTitle1: string
  teamSectionTitle2: string
  teamSectionSubtitle: string
  // Clients Sheet Header
  clientsSheetTitle: string
  clientsSheetSubtitle: string
  // Portfolio Page Header
  portfolioBadge: string
  portfolioTitleLine1: string
  portfolioTitleLine2: string
  portfolioSubtitle: string
  portfolioCategories: string[]
  // Pricing Page Header
  pricingBadge: string
  pricingTitleLine1: string
  pricingTitleLine2: string
  pricingSubtitle: string
  // Contact & Office Address
  email: string
  whatsappNumber: string
  whatsappDisplay: string
  address: string
  mapsUrl: string
  // Social & Ecosystem Links
  instagramUrl: string
  githubUrl: string
  linkedinUrl: string
  tiktokUrl?: string
  gamezUrl: string
  marketUrl: string
  internshipUrl?: string
  // Footer & CTA
  ctaBadge: string
  ctaHeadline: string
  ctaSubheadline: string
  footerBio: string
  // Shorthand & Extended Settings
  companyName?: string
  brandShort?: string
  heroKicker?: string
  heroTitleAccent?: string
  heroLead?: string
  stat1Value?: string
  stat1Label?: string
  stat2Value?: string
  stat2Label?: string
  stat3Value?: string
  stat3Label?: string
  visionP1?: string
  visionP2?: string
  ctaTitle?: string
  ctaDesc?: string
  phoneDisplay?: string
  locationShort?: string
  buyMeACoffeeUrl?: string
  copyrightText?: string
}

export interface PillarItem {
  id: string
  letter: string
  title: string
  desc: string
  orderIndex: number
  isActive: boolean
}

export interface StrengthItem {
  id: string
  icon: string
  title: string
  desc: string
  tag: string
  orderIndex: number
  isActive: boolean
}

export interface TeamMemberItem {
  id: string
  initial: string
  name: string
  shortName: string
  role: string
  shortRole: string
  photo: string
  isIdCard: boolean
  objectPosition: string
  bio: string
  skills: string[]
  orderIndex: number
  isActive: boolean
}

export interface ClientItem {
  id: string
  name: string
  shortName: string
  src: string
  url: string | null
  orderIndex: number
  isActive: boolean
}

export interface TestimonialItem {
  id: string
  large: boolean
  initial: string
  author: string
  role: string
  review: string
  orderIndex: number
  isActive: boolean
}

export interface ProjectDetails {
  client?: string
  year?: string
  duration?: string
  role?: string
  challenge?: string
  solution?: string
  features?: string[]
  results?: Array<{ value: string; label: string }>
}

export interface ProjectItem {
  id: string
  title: string
  category: string
  group: string
  icon: string
  metric: string
  desc: string
  stack: string[]
  image?: string
  gallery?: string[]
  details?: ProjectDetails
  demoUrl?: string
  orbGradient: string
  previewBg: string
  orderIndex: number
  isActive: boolean
}

export interface PricingFeature {
  text: string
  included: boolean
}

export interface PricingPlanItem {
  id: string
  badge: string
  title: string
  price: string
  period: string
  description: string
  popular: boolean
  icon: string
  features: PricingFeature[]
  note: string
  ctaText: string
  ctaLink: string
  orderIndex: number
  isActive: boolean
}

export interface ContactMessageItem {
  id: string
  name: string
  email: string
  message: string
  status: 'unread' | 'read' | 'replied'
  createdAt: string
}

export interface AnalyticsEventItem {
  id: string
  type: 'click' | 'pageview'
  category: 'portal' | 'ecosystem' | 'social' | 'navigation' | 'whatsapp' | 'client' | 'pricing' | 'portfolio' | 'cta' | 'page'
  label: string
  targetUrl: string
  sourcePage: string
  device: 'mobile' | 'desktop' | 'tablet'
  browser: string
  referrer?: string
  createdAt: string
}

export interface LinkClickCounter {
  key: string
  label: string
  category: string
  targetUrl: string
  sourcePage: string
  totalClicks: number
  mobileClicks: number
  desktopClicks: number
  tabletClicks: number
  lastClickedAt: string
}

export interface PageViewCounter {
  path: string
  title: string
  totalViews: number
  mobileViews: number
  desktopViews: number
  tabletViews: number
  lastViewedAt: string
}

export interface CmsDatabase {
  adminUsers: AdminUser[]
  settings: SiteSettings
  pillars: PillarItem[]
  strengths: StrengthItem[]
  team: TeamMemberItem[]
  clients: ClientItem[]
  testimonials: TestimonialItem[]
  projects: ProjectItem[]
  pricing: PricingPlanItem[]
  messages: ContactMessageItem[]
  analyticsEvents: AnalyticsEventItem[]
  linkCounters: Record<string, LinkClickCounter>
  pageCounters: Record<string, PageViewCounter>
}

export function hashPasswordWithSalt(password: string, salt?: string): { salt: string; hash: string } {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex')
  const hash = crypto.scryptSync(password, usedSalt, 64).toString('hex')
  return { salt: usedSalt, hash }
}

export function getDefaultSeedData(): CmsDatabase {
  const defaultAdminCreds = hashPasswordWithSalt('kelabang2026', 'icraft_static_salt_2026')

  return {
    adminUsers: [
      {
        id: 'admin-1',
        email: 'admin@icraftds.id',
        name: 'Administrator iCraft.DS',
        role: 'Superadmin',
        passwordHash: defaultAdminCreds.hash,
        salt: defaultAdminCreds.salt,
        updatedAt: new Date().toISOString()
      }
    ],
    settings: { ...DEFAULT_SETTINGS },
    pillars: [
      {
        id: 'pillar-1',
        letter: 'I',
        title: 'Innovative',
        desc: 'Kami akan berinovasi terhadap produk yang akan dibuat',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'pillar-2',
        letter: 'C',
        title: 'Creative',
        desc: 'Kami akan berkreasi terhadap produk yang akan dibuat',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'pillar-3',
        letter: 'R',
        title: 'Responsible',
        desc: 'Kami akan bertanggung jawab terhadap produk yang akan dibuat',
        orderIndex: 3,
        isActive: true
      },
      {
        id: 'pillar-4',
        letter: 'A',
        title: 'Accurate',
        desc: 'Kami akan membuat produk yang sesuai dengan keinginan',
        orderIndex: 4,
        isActive: true
      },
      {
        id: 'pillar-5',
        letter: 'F',
        title: 'Facilitative',
        desc: 'Sistem yang kami buat sudah teroptimisasi sehingga cepat saat dijalankan',
        orderIndex: 5,
        isActive: true
      },
      {
        id: 'pillar-6',
        letter: 'T',
        title: 'Trustworthy',
        desc: 'Kami terpercaya dalam menyajikan proses bisnis yang dibangun',
        orderIndex: 6,
        isActive: true
      }
    ],
    strengths: [
      {
        id: 'str-1',
        icon: 'fa-solid fa-bolt',
        title: 'Ultra-Low Latency',
        desc: 'Optimasi aset dan arsitektur server modern yang memastikan waktu muat halaman dalam hitungan milidetik.',
        tag: 'Performance',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'str-2',
        icon: 'fa-solid fa-cubes',
        title: 'Modular Architecture',
        desc: 'Struktur microservices dan komponen terisolasi yang mudah diperluas seiring pertumbuhan bisnis Anda.',
        tag: 'Scalability',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'str-3',
        icon: 'fa-solid fa-wand-magic-sparkles',
        title: 'Avant-Garde Design',
        desc: 'Eksplorasi bentuk kaca asimetris, tipografi editorial, dan visual 3D yang membedakan brand Anda.',
        tag: 'Aesthetics',
        orderIndex: 3,
        isActive: true
      },
      {
        id: 'str-4',
        icon: 'fa-solid fa-headset',
        title: 'Dedicated Support',
        desc: 'Pendampingan teknis langsung dari engineer berpengalaman hingga aplikasi berjalan 100% lancar.',
        tag: 'Reliability',
        orderIndex: 4,
        isActive: true
      }
    ],
    team: [
      {
        id: 'team-1',
        initial: 'MI',
        name: 'Muhammad Irsyaad Fatahilah',
        shortName: 'M. Irsyaad',
        role: 'Chief Executive Officer (CEO)',
        shortRole: 'CEO',
        photo: '/images/team/id-irsyaad.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Memimpin visi strategis, kemitraan bisnis, dan arah inovasi produk digital di PT. Nirmala Kreasi Bersama (iCraft Digital Service).',
        skills: ['Executive Leadership', 'Product Vision', 'Strategic Partnership'],
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'team-2',
        initial: 'CG',
        name: 'Cikal Gemintang Seya',
        shortName: 'Cikal G.',
        role: 'Chief Technology Officer (CTO)',
        shortRole: 'CTO',
        photo: '/images/team/id-cikal.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Merancang arsitektur sistem terdistribusi, standar rekayasa perangkat lunak, serta infrastruktur cloud berkecepatan tinggi.',
        skills: ['System Architecture', 'Cloud Infrastructure', 'Fullstack Engineering'],
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'team-3',
        initial: 'FM',
        name: 'Fadhil Maulana',
        shortName: 'Fadhil M.',
        role: 'Chief Operating Officer (COO)',
        shortRole: 'COO',
        photo: '/images/team/id-fadhil.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Mengawal eksekusi operasional proyek, manajemen kualitas pengiriman produk, dan kelancaran kolaborasi lintas tim.',
        skills: ['Operations Management', 'Project Delivery', 'Quality Assurance'],
        orderIndex: 3,
        isActive: true
      },
      {
        id: 'team-4',
        initial: 'RM',
        name: 'Rifki Ahmad Maulana',
        shortName: 'Rifki A.',
        role: 'Chief Marketing Officer (CMO)',
        shortRole: 'CMO',
        photo: '/images/team/id-rifki.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Membangun identitas brand iCraft, strategi pertumbuhan pasar digital, serta komunikasi kreatif yang berdampak luas.',
        skills: ['Brand Strategy', 'Growth Marketing', 'Creative Direction'],
        orderIndex: 4,
        isActive: true
      },
      {
        id: 'team-5',
        initial: 'FA',
        name: 'Firdaus Arifin',
        shortName: 'Firdaus A.',
        role: 'Anggota tim iCraft',
        shortRole: 'Tim iCraft',
        photo: '/images/team/id-firdaus.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Mengelola tata kelola keuangan korporasi, perencanaan investasi teknologi, dan keberlanjutan bisnis jangka panjang.',
        skills: ['Corporate Finance', 'Risk Management', 'Business Planning'],
        orderIndex: 5,
        isActive: true
      },
      {
        id: 'team-6',
        initial: 'MI',
        name: 'Muhammad Iqbal Januar',
        shortName: 'M. Iqbal',
        role: 'Anggota tim iCraft',
        shortRole: 'Tim iCraft',
        photo: '/images/team/id-iqbal.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Engineer serba bisa yang siap mengeksekusi berbagai kebutuhan teknis, integrasi fitur lintas platform, hingga optimasi sistem.',
        skills: ['Fullstack Dev', 'Problem Solver', 'Cross-Functional'],
        orderIndex: 6,
        isActive: true
      },
      {
        id: 'team-7',
        initial: 'RZ',
        name: 'Randi Zakaria Putra',
        shortName: 'Randi Z.',
        role: 'Anggota tim iCraft',
        shortRole: 'Tim iCraft',
        photo: '/images/team/id-randi.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Spesialis eksekusi cepat di berbagai lini pengembangan web interaktif, arsitektur aplikasi modern, dan ekosistem produk iCraft.',
        skills: ['Web Engineering', 'UI/UX Implementation', 'System Integration'],
        orderIndex: 7,
        isActive: true
      },
      {
        id: 'team-8',
        initial: 'RI',
        name: 'Rafli Irawan',
        shortName: 'Rafli I.',
        role: 'Anggota tim iCraft',
        shortRole: 'Tim iCraft',
        photo: '/images/team/id-rafli.png',
        isIdCard: true,
        objectPosition: 'center 15%',
        bio: 'Bagian dari tim kreatif dan teknis iCraft Digital Service yang mendukung eksekusi berbagai produk dan ekosistem digital.',
        skills: ['Creative Tech', 'Digital Production', 'Team Collaboration'],
        orderIndex: 8,
        isActive: true
      }
    ],
    clients: [
      {
        id: 'client-1',
        name: 'PT. Kereta Api Indonesia (Persero)',
        shortName: 'PT. Kereta Api Indonesia',
        src: '/images/clients/kai.png',
        url: 'kai.id',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'client-2',
        name: 'PT. Bringin Karya Sejahtera',
        shortName: 'PT. Bringin Karya Sejahtera',
        src: '/images/clients/bks.png',
        url: 'bks.id',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'client-3',
        name: 'PT. Satu Visi Kreasi Indonesia',
        shortName: 'PT. Satu Visi Kreasi Indonesia',
        src: '/images/clients/savikindo.png',
        url: 'savikindo.co.id',
        orderIndex: 3,
        isActive: true
      },
      {
        id: 'client-4',
        name: 'PT. Pratama Handika Sukses',
        shortName: 'PT. Pratama Handika Sukses',
        src: '/images/clients/prahansu.png',
        url: 'prahansu.com',
        orderIndex: 4,
        isActive: true
      },
      {
        id: 'client-5',
        name: 'PT. Charis Perkasa Amarta',
        shortName: 'PT. Charis Perkasa Amarta',
        src: '/images/clients/charis.png',
        url: null,
        orderIndex: 5,
        isActive: true
      }
    ],
    testimonials: [
      {
        id: 'testi-1',
        large: true,
        initial: 'S',
        author: 'PT. Satu Visi Kreasi Indonesia',
        role: 'Enterprise Partner — savikindo.co.id',
        review:
          'iCraft membantu kami membangun ekosistem landing page korporasi serta portal produk Simak PPDB dan Simak Monitoring dengan performa sangat cepat, stabil, dan tampilan modern yang meningkatkan kepercayaan klien kami.',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'testi-2',
        large: false,
        initial: 'H',
        author: 'Tim Hubin SMKN 13 Bandung',
        role: 'Institusi Pendidikan — Hubin 13',
        review:
          'Aplikasi pemetaan Praktik Kerja Lapangan (PKL) yang dirancang iCraft sangat mempermudah koordinasi siswa, sekolah, dan industri secara terintegrasi.',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'testi-3',
        large: false,
        initial: 'P',
        author: 'PT. Pratama Handika Sukses',
        role: 'Corporate Client — prahansu.com',
        review:
          'Infrastruktur web yang sangat cepat dan aman. Tim iCraft sangat responsif dalam menerjemahkan proses bisnis kami ke dalam sistem digital.',
        orderIndex: 3,
        isActive: true
      }
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'Hubin 13',
        category: 'Web Application / EduTech',
        group: 'Korporasi & Instansi',
        icon: 'fa-solid fa-map-location-dot',
        metric: 'PKL Mapping System — SMKN 13 Bandung',
        desc: 'Aplikasi web terintegrasi untuk membantu siswa, pembimbing sekolah, dan pihak industri dalam proses pengajuan, pemetaan, penempatan, serta monitoring Praktik Kerja Lapangan (PKL) secara real-time.',
        stack: ['Laravel', 'Vue.js', 'MySQL', 'Tailwind CSS'],
        image: '/images/projects/hubin-13.webp',
        gallery: [],
        details: {
          client: 'SMKN 13 Bandung (Hubin)',
          year: '2025',
          duration: '6 Minggu',
          role: 'Fullstack Web, UI/UX, Database Design',
          challenge: 'Proses pengajuan, pemetaan kuota industri, dan pelaporan Praktik Kerja Lapangan (PKL) sebelumnya dilakukan secara manual menggunakan spreadsheet terpisah, sehingga sering terjadi bentrok kuota dan keterlambatan rekap data siswa.',
          solution: 'iCraft merancang portal terpusat berbasis peran (Siswa, Guru Pembimbing, Admin Hubin) dengan validasi kuota industri otomatis, alur persetujuan digital, serta dashboard pemetaan yang mudah dipantau secara real-time.',
          features: [
            'Pengajuan lokasi industri mandiri & katalog mitra PKL sekolah',
            'Validasi kuota otomatis dan persetujuan berjenjang oleh Admin Hubin',
            'Dashboard pemetaan penempatan siswa per jurusan & perusahaan',
            'Rekap laporan dan ekspor data pemetaan siap cetak untuk sekolah'
          ],
          results: [
            { value: '100%', label: 'Alur Pemetaan Terdigitalisasi' },
            { value: '3 Peran', label: 'Portal Siswa, Pembimbing & Admin' },
            { value: '3x Lebih Cepat', label: 'Proses Rekap Penempatan PKL' }
          ]
        },
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #67e8f9 0%, #0284c7 50%, #1e3a8a 100%)',
        previewBg: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85) 0%, rgba(20, 114, 255, 0.72) 100%)',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'proj-2',
        title: 'svknd.id — Savikindo',
        category: 'Corporate Landing Page',
        group: 'Korporasi & Instansi',
        icon: 'fa-solid fa-building',
        metric: 'PT. Satu Visi Kreasi Indonesia',
        desc: 'Landing page resmi perusahaan PT. Satu Visi Kreasi Indonesia dengan arsitektur web cepat, desain interaktif, dan optimasi SEO untuk memperkuat profil korporasi.',
        stack: ['Nuxt', 'Vue.js', 'Tailwind CSS', 'Cloudflare'],
        image: '/images/projects/savikindo.webp',
        gallery: [
          '/images/projects/simak-ppdb.webp',
          '/images/projects/simak-monitoring.webp'
        ],
        details: {
          client: 'PT. Satu Visi Kreasi Indonesia',
          year: '2025',
          duration: '4 Minggu',
          role: 'UI/UX Design, Frontend Engineering, SEO & CDN',
          challenge: 'Perusahaan membutuhkan identitas digital korporasi yang modern, cepat diakses dari berbagai jaringan, serta mampu menampilkan portofolio produk ekosistem Simak secara kredibel di hadapan klien instansi dan sekolah.',
          solution: 'Kami membangun website korporasi berbasis Nuxt & Vue dengan arsitektur halaman ringan, hierarki informasi yang jelas untuk tim sales, optimasi SEO teknis, serta distribusi aset global melalui Cloudflare.',
          features: [
            'Profil perusahaan interaktif dengan navigasi ringkas & responsif',
            'Integrasi showcase ekosistem produk (Simak PPDB & Simak Monitoring)',
            'Optimasi SEO on-page, Open Graph, dan struktur semantic HTML',
            'Kecepatan muat instan dengan caching edge Cloudflare'
          ],
          results: [
            { value: '99/100', label: 'Skor Performa Lighthouse' },
            { value: '< 0.8s', label: 'Waktu Muat Halaman Utama' },
            { value: '3 Portal', label: 'Ekosistem Produk Terhubung' }
          ]
        },
        demoUrl: 'https://savikindo.co.id',
        orbGradient: 'radial-gradient(circle at 30% 30%, #7dd3fc 0%, #2563eb 55%, #1e40af 100%)',
        previewBg: 'linear-gradient(135deg, rgba(30, 58, 138, 0.85) 0%, rgba(14, 165, 233, 0.75) 100%)',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'proj-3',
        title: 'Simak PPDB',
        category: 'Product Landing Page',
        group: 'Korporasi & Instansi',
        icon: 'fa-solid fa-graduation-cap',
        metric: 'Admission Platform — Savikindo',
        desc: 'Landing page produk sistem informasi penerimaan peserta didik baru (PPDB) milik PT. Satu Visi Kreasi Indonesia dengan alur informasi pendaftaran yang terstruktur dan konversi tinggi.',
        stack: ['Vue.js', 'Tailwind CSS', 'TypeScript', 'Cloudflare'],
        image: '/images/projects/simak-ppdb.webp',
        gallery: [
          '/images/projects/savikindo.webp'
        ],
        details: {
          client: 'PT. Satu Visi Kreasi Indonesia',
          year: '2025',
          duration: '3 Minggu',
          role: 'Product Landing Page, UI/UX, Frontend',
          challenge: 'Sekolah dan calon mitra membutuhkan penjelasan visual yang cepat dipahami tentang bagaimana sistem PPDB online menyederhanakan pendaftaran, verifikasi berkas, dan pengumuman seleksi.',
          solution: 'Dirancang halaman produk berorientasi konversi yang menampilkan alur kerja PPDB langkah demi langkah, pratinjau antarmuka aplikasi nyata, dan CTA langsung untuk permintaan demo.',
          features: [
            'Showcase alur seleksi PPDB dari pendaftaran hingga verifikasi berkas',
            'Pratinjau antarmuka sistem yang responsif di desktop & mobile',
            'Struktur copywriting berfokus pada kebutuhan panitia sekolah',
            'Integrasi tombol permintaan demo langsung ke tim Savikindo'
          ],
          results: [
            { value: '98/100', label: 'Skor Performa & Aksesibilitas' },
            { value: '100%', label: 'Responsif di Mobile & Desktop' },
            { value: 'Siap Demo', label: 'Alur Konversi Langsung ke Sales' }
          ]
        },
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #a5f3fc 0%, #0d9488 55%, #115e59 100%)',
        previewBg: 'linear-gradient(135deg, rgba(15, 23, 42, 0.88) 0%, rgba(2, 132, 199, 0.78) 100%)',
        orderIndex: 3,
        isActive: true
      },
      {
        id: 'proj-4',
        title: 'Simak Monitoring',
        category: 'Enterprise Monitoring',
        group: 'Korporasi & Instansi',
        icon: 'fa-solid fa-chart-line',
        metric: 'Realtime Analytics — Savikindo',
        desc: 'Platform landing page dan visualisasi produk monitoring milik PT. Satu Visi Kreasi Indonesia untuk memantau performa dan data operasional secara terpusat.',
        stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
        image: '/images/projects/simak-monitoring.webp',
        gallery: [
          '/images/projects/savikindo.webp'
        ],
        details: {
          client: 'PT. Satu Visi Kreasi Indonesia',
          year: '2025',
          duration: '3 Minggu',
          role: 'Frontend Architecture, Data Visualization UI',
          challenge: 'Pengambil keputusan di institusi pendidikan kesulitan memantau metrik sekolah dan operasional lintas unit jika data tersebar di berbagai halaman dan laporan statis.',
          solution: 'Kami menghadirkan antarmuka landing page & visualisasi produk monitoring yang menonjolkan keterbacaan data, ringkasan KPI terpusat, dan tampilan modern untuk presentasi klien enterprise.',
          features: [
            'Visualisasi ringkasan metrik operasional dalam satu portal terpadu',
            'Desain antarmuka bersih yang memudahkan pembacaan grafik & status',
            'Struktur modular yang siap diperluas untuk modul analitik lanjutan',
            'Optimasi performa rendering pada perangkat dengan spesifikasi beragam'
          ],
          results: [
            { value: '1 Portal', label: 'Pemantauan Data Terpusat' },
            { value: 'Real-Time', label: 'Visualisasi Metrik & Status' },
            { value: '97/100', label: 'Skor Kecepatan Halaman' }
          ]
        },
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #38bdf8 0%, #0066ff 55%, #1e3a8a 100%)',
        previewBg: 'linear-gradient(135deg, rgba(23, 37, 84, 0.88) 0%, rgba(37, 99, 235, 0.75) 100%)',
        orderIndex: 4,
        isActive: true
      },
      {
        id: 'proj-5',
        title: 'Sistem Absensi Kampus',
        category: 'Web App / Skripsi',
        group: 'Skripsi & Akademik',
        icon: 'fa-solid fa-qrcode',
        metric: 'Real-time Geolocation',
        desc: 'Aplikasi presensi mahasiswa berbasis QR Code dinamis dan validasi radius koordinat GPS kampus secara real-time.',
        stack: ['Laravel', 'MySQL', 'Tailwind CSS', 'JavaScript'],
        image: '',
        gallery: [],
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #67e8f9 0%, #0284c7 50%, #1e3a8a 100%)',
        previewBg: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85) 0%, rgba(20, 114, 255, 0.72) 100%)',
        orderIndex: 5,
        isActive: true
      },
      {
        id: 'proj-6',
        title: 'E-Commerce & POS Cloud',
        category: 'Fullstack / UMKM',
        group: 'Bisnis & UMKM',
        icon: 'fa-solid fa-bag-shopping',
        metric: 'Auto Payment Gateway',
        desc: 'Platform toko online dan kasir terintegrasi kalkulasi ongkir otomatis serta pembayaran QRIS / Virtual Account.',
        stack: ['Laravel', 'Vue.js', 'MySQL', 'Midtrans'],
        image: '',
        gallery: [],
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #93c5fd 0%, #4f46e5 55%, #312e81 100%)',
        previewBg: 'linear-gradient(135deg, rgba(30, 27, 75, 0.85) 0%, rgba(20, 114, 255, 0.75) 100%)',
        orderIndex: 6,
        isActive: true
      },
      {
        id: 'proj-7',
        title: 'IoT Telemetry Dashboard',
        category: 'Dashboard / Skripsi',
        group: 'Startup & IoT',
        icon: 'fa-solid fa-satellite-dish',
        metric: 'WebSocket Telemetry',
        desc: 'Panel monitoring sensor mikrokontroler (ESP32/Arduino) secara real-time dengan grafik telemetri langsung dan kontrol aktuator.',
        stack: ['Node.js', 'Vue.js', 'PostgreSQL', 'Docker'],
        image: '',
        gallery: [],
        demoUrl: '',
        orbGradient: 'radial-gradient(circle at 30% 30%, #67e8f9 0%, #0284c7 50%, #0f172a 100%)',
        previewBg: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(6, 182, 212, 0.75) 100%)',
        orderIndex: 7,
        isActive: true
      }
    ],
    pricing: [
      {
        id: 'plan-1',
        badge: 'Starter Deployment',
        title: 'Paket Tugas Biasa',
        price: '100rb',
        period: '/ project',
        description: 'Cocok buat ngetest online atau ngumpulin link buat tugas harian/mingguan.',
        popular: false,
        icon: 'fa-solid fa-cloud-arrow-up',
        features: [
          { text: 'Shared Hosting Server', included: true },
          { text: 'Subdomain Gratis', included: true },
          { text: 'Tanpa perbaikan error coding', included: false },
          { text: 'Support standar (Non-prioritas)', included: false }
        ],
        note: '',
        ctaText: 'Pilih Paket Basic',
        ctaLink:
          'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Tugas%20Biasa%20(100rb)',
        orderIndex: 1,
        isActive: true
      },
      {
        id: 'plan-2',
        badge: 'Full Managed • Sidang Ready',
        title: 'Terima Beres (Skripsi)',
        price: '200rb',
        period: '/ project',
        description: 'Aman buat presentasi sidang! Dibantu sampai aplikasi online 100% dan lancar jaya.',
        popular: true,
        icon: 'fa-solid fa-crown',
        features: [
          { text: 'Layanan Jasa Hosting s/d Jadi', included: true },
          { text: 'Domain Custom (.my.id / .biz.id)', included: true },
          { text: 'Error coding saat hosting dibenerin full', included: true },
          { text: 'Konsultasi & Support via PC s/d sidang', included: true }
        ],
        note: '*Domain selain .my.id / .biz.id akan dikenakan biaya tambahan sesuai harga domain di pasaran.',
        ctaText: 'Pesan Sekarang (PC)',
        ctaLink:
          'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Terima%20Beres%20Skripsi%20(200rb)',
        orderIndex: 2,
        isActive: true
      },
      {
        id: 'plan-3',
        badge: 'High Spec • Team Project',
        title: 'Tugas Kelompok (Tim)',
        price: '350rb',
        period: '/ project',
        description: 'Buat tugas besar (Tubes) kelompok yang butuh resource server agak gede.',
        popular: false,
        icon: 'fa-solid fa-microchip',
        features: [
          { text: 'Hosting Server Spesifikasi Tinggi', included: true },
          { text: 'Domain Custom (.my.id/.biz.id/.xyz)', included: true },
          { text: 'Optimasi Database & Source Code Backend', included: true },
          { text: 'Free Maintenance Server s/d Dapet Nilai', included: true }
        ],
        note: '',
        ctaText: 'Pilih Paket Tim',
        ctaLink:
          'https://wa.me/6285174264123?text=Halo%20iCraft,%20saya%20ingin%20pesan%20Paket%20Tugas%20Kelompok%20(350rb)',
        orderIndex: 3,
        isActive: true
      }
    ],
    messages: [
      {
        id: 'msg-1',
        name: 'Sistem iCraft CMS',
        email: 'admin@icraftds.id',
        message: 'Selamat datang di Panel Admin Dinamis iCraft.DS! Seluruh konten website Company Profile kini dapat dikelola secara real-time.',
        status: 'unread',
        createdAt: new Date().toISOString()
      }
    ],
    analyticsEvents: [],
    linkCounters: {
      'portal::web-icraft': {
        key: 'portal::web-icraft',
        label: 'Web iCraft Digital Service',
        category: 'portal',
        targetUrl: '/',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::ic-gamez': {
        key: 'portal::ic-gamez',
        label: 'iC-Game Z (EdTech)',
        category: 'ecosystem',
        targetUrl: 'https://gamez.icraftds.id',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::ic-market': {
        key: 'portal::ic-market',
        label: 'iC-Market (Marketplace)',
        category: 'ecosystem',
        targetUrl: 'https://market.icraftds.id',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::ic-internship': {
        key: 'portal::ic-internship',
        label: 'iC-Internship (Program Magang)',
        category: 'ecosystem',
        targetUrl: 'https://internship.icraftds.id',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::whatsapp-hotline': {
        key: 'portal::whatsapp-hotline',
        label: 'WhatsApp Hotline (Portal)',
        category: 'whatsapp',
        targetUrl: 'https://wa.me/6285174264123',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::instagram': {
        key: 'portal::instagram',
        label: 'Instagram (@icraft.ds)',
        category: 'social',
        targetUrl: 'https://www.instagram.com/icraft.ds/',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::tiktok': {
        key: 'portal::tiktok',
        label: 'TikTok (@icraft.ds)',
        category: 'social',
        targetUrl: 'https://www.tiktok.com/@icraft.ds',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::linkedin': {
        key: 'portal::linkedin',
        label: 'LinkedIn iCraft.DS',
        category: 'social',
        targetUrl: 'https://www.linkedin.com/in/icraft-digital-service-3328b83b6',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      },
      'portal::email': {
        key: 'portal::email',
        label: 'Email Resmi iCraft',
        category: 'social',
        targetUrl: 'mailto:icraft.digitals@gmail.com',
        sourcePage: '/portal',
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: ''
      }
    },
    pageCounters: {
      '/portal': {
        path: '/portal',
        title: 'Portal Ekosistem (Linktree)',
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: ''
      },
      '/': {
        path: '/',
        title: 'Beranda Utama 3D & Company Profile',
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: ''
      },
      '/portfolio': {
        path: '/portfolio',
        title: 'Halaman Portofolio Karya',
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: ''
      },
      '/pricing': {
        path: '/pricing',
        title: 'Halaman Paket Cloud Hosting',
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: ''
      },
      '/buyuscoffee': {
        path: '/buyuscoffee',
        title: 'Halaman Buy Us Coffee',
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: ''
      }
    }
  }
}

import {
  createPgCollectionItem,
  createPgMessage,
  deletePgCollectionItem,
  findPgAdminByEmail,
  findPgAdminByIdOrEmail,
  getPgAnalyticsSnapshot,
  readAllFromPostgres,
  readPublicCmsFromPostgres,
  recordPgAnalyticsEvent,
  reorderPgCollectionItems,
  resetPgAnalyticsSnapshot,
  seedPostgresFromData,
  updatePgAdmin,
  updatePgCollectionItem,
  updatePgSettings,
  type MutableCollectionKey,
  type OrderedCollectionKey
} from '../database/repository'
import { getDb, hasDatabaseUrl } from '../database/client'
import { siteSettings } from '../database/schema'

const DB_DIR = path.resolve(process.cwd(), '.data')
const DB_FILE = path.join(DB_DIR, 'icraft-cms.json')

let memoryCache: CmsDatabase | null = null
let lastMtimeMs = 0
let pgSeedPromise: Promise<void> | null = null

export function readJsonCmsDb(): CmsDatabase {
  try {
    if (!fs.existsSync(DB_DIR)) {
      fs.mkdirSync(DB_DIR, { recursive: true })
    }

    if (!fs.existsSync(DB_FILE)) {
      const seed = getDefaultSeedData()
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf-8')
      memoryCache = seed
      lastMtimeMs = fs.statSync(DB_FILE).mtimeMs
      return seed
    }

    const stat = fs.statSync(DB_FILE)
    if (memoryCache && stat.mtimeMs === lastMtimeMs) {
      return memoryCache
    }

    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    const parsed = JSON.parse(raw) as Partial<CmsDatabase>
    const defaults = getDefaultSeedData()

    const merged: CmsDatabase = {
      adminUsers: parsed.adminUsers?.length ? parsed.adminUsers : defaults.adminUsers,
      settings: resolveSiteSettings(parsed.settings),
      pillars: parsed.pillars ?? defaults.pillars,
      strengths: parsed.strengths ?? defaults.strengths,
      team: parsed.team ?? defaults.team,
      clients: parsed.clients ?? defaults.clients,
      testimonials: parsed.testimonials ?? defaults.testimonials,
      projects: parsed.projects ?? defaults.projects,
      pricing: parsed.pricing ?? defaults.pricing,
      messages: parsed.messages ?? defaults.messages,
      analyticsEvents: Array.isArray(parsed.analyticsEvents) ? parsed.analyticsEvents : [],
      linkCounters: { ...defaults.linkCounters, ...(parsed.linkCounters || {}) },
      pageCounters: { ...defaults.pageCounters, ...(parsed.pageCounters || {}) }
    }

    memoryCache = merged
    lastMtimeMs = stat.mtimeMs
    return merged
  } catch (err) {
    console.error('[CMS DB] Error reading JSON fallback, using default seed:', err)
    const fallback = getDefaultSeedData()
    memoryCache = fallback
    return fallback
  }
}

export function writeJsonCmsDb(data: CmsDatabase): CmsDatabase {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true })
  }
  const tmpFile = `${DB_FILE}.tmp`
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8')
  fs.renameSync(tmpFile, DB_FILE)
  memoryCache = data
  try {
    lastMtimeMs = fs.statSync(DB_FILE).mtimeMs
  } catch {
    // ignore
  }
  return data
}

async function ensurePostgresSeeded(): Promise<void> {
  if (!pgSeedPromise) {
    pgSeedPromise = (async () => {
      try {
        const db = getDb()
        const existing = await db.select({ id: siteSettings.id }).from(siteSettings).limit(1)
        if (existing.length === 0) {
          await seedPostgresFromData(readJsonCmsDb(), { overwrite: false })
        }
      } catch (err) {
        pgSeedPromise = null
        throw err
      }
    })()
  }
  await pgSeedPromise
}

export async function readCmsDb(): Promise<CmsDatabase> {
  if (!hasDatabaseUrl()) {
    return readJsonCmsDb()
  }
  await ensurePostgresSeeded()
  return readAllFromPostgres()
}

export async function writeCmsDb(data: CmsDatabase): Promise<CmsDatabase> {
  if (!hasDatabaseUrl()) {
    return writeJsonCmsDb(data)
  }
  await seedPostgresFromData(data, { overwrite: true })
  return data
}

export async function getPublicCmsSnapshot(includeAll: boolean) {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const getOrder = (item: any) => Number(item.orderIndex ?? item.sortOrder ?? 0)
    const sortByOrder = <T>(arr: T[]) => [...arr].sort((a, b) => getOrder(a) - getOrder(b))

    if (includeAll) {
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

    const filterActive = <T extends { isActive: boolean }>(arr: T[]) =>
      arr.filter((item) => item.isActive !== false).sort((a, b) => getOrder(a) - getOrder(b))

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
  }

  await ensurePostgresSeeded()
  return readPublicCmsFromPostgres(includeAll)
}

export async function findAdminUserByEmail(email: string): Promise<AdminUser | null> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const normalized = email.trim().toLowerCase()
    return db.adminUsers.find((u) => u.email.toLowerCase() === normalized) || null
  }
  await ensurePostgresSeeded()
  return findPgAdminByEmail(email)
}

export async function findAdminUserByIdOrEmail(id: string, email: string): Promise<AdminUser | null> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    return db.adminUsers.find((a) => a.id === id || a.email.toLowerCase() === email.toLowerCase()) || null
  }
  await ensurePostgresSeeded()
  return findPgAdminByIdOrEmail(id, email)
}

export async function updateAdminUserAccount(id: string, patch: Partial<AdminUser>): Promise<AdminUser | null> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const idx = db.adminUsers.findIndex((a) => a.id === id)
    if (idx === -1) return null
    const updated = {
      ...db.adminUsers[idx]!,
      ...patch,
      updatedAt: new Date().toISOString()
    }
    db.adminUsers[idx] = updated
    writeJsonCmsDb(db)
    return updated
  }
  await ensurePostgresSeeded()
  return updatePgAdmin(id, patch)
}

export async function updateSiteSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    db.settings = { ...db.settings, ...patch }
    writeJsonCmsDb(db)
    return db.settings
  }
  await ensurePostgresSeeded()
  return updatePgSettings(patch)
}

export async function createCmsCollectionItem(
  collection: OrderedCollectionKey,
  body: Record<string, any>
): Promise<Record<string, any>> {
  const id =
    body.id && String(body.id).trim()
      ? String(body.id).trim()
      : `${collection.slice(0, 3)}-${crypto.randomBytes(4).toString('hex')}`

  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const list = db[collection] as Array<Record<string, any>>
    const maxOrder = list.reduce(
      (max, item) => Math.max(max, Number(item.orderIndex ?? item.sortOrder) || 0),
      0
    )
    const newItem: Record<string, any> = {
      ...body,
      id,
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      orderIndex: body.orderIndex !== undefined ? Number(body.orderIndex) : maxOrder + 1
    }
    list.push(newItem)
    ;(db as Record<string, any>)[collection] = list
    writeJsonCmsDb(db)
    return newItem
  }

  await ensurePostgresSeeded()
  return createPgCollectionItem(collection, { ...body, id })
}

export async function updateCmsCollectionItem(
  collection: MutableCollectionKey,
  id: string,
  body: Record<string, any>
): Promise<Record<string, any> | null> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const list = db[collection] as Array<Record<string, any>>
    const index = list.findIndex((item) => item.id === id)
    if (index === -1) return null
    const updatedItem = { ...list[index], ...body, id }
    list[index] = updatedItem
    ;(db as Record<string, any>)[collection] = list
    writeJsonCmsDb(db)
    return updatedItem
  }

  await ensurePostgresSeeded()
  return updatePgCollectionItem(collection, id, body)
}

export async function deleteCmsCollectionItem(
  collection: MutableCollectionKey,
  id: string
): Promise<Record<string, any> | null> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const list = db[collection] as Array<Record<string, any>>
    const index = list.findIndex((item) => item.id === id)
    if (index === -1) return null
    const [deleted] = list.splice(index, 1)
    ;(db as Record<string, any>)[collection] = list
    writeJsonCmsDb(db)
    return deleted || null
  }

  await ensurePostgresSeeded()
  return deletePgCollectionItem(collection, id)
}

export async function reorderCmsCollectionItems(
  collection: OrderedCollectionKey,
  ids: string[]
): Promise<Array<Record<string, any>>> {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    const list = db[collection] as Array<Record<string, any>>
    const positions = new Map(ids.map((id, index) => [id, index + 1]))
    for (const item of list) {
      const position = positions.get(item.id)
      if (position !== undefined) {
        item.orderIndex = position
        item.sortOrder = position
      }
    }
    list.sort((a, b) => Number(a.orderIndex ?? a.sortOrder ?? 0) - Number(b.orderIndex ?? b.sortOrder ?? 0))
    ;(db as Record<string, any>)[collection] = list
    writeJsonCmsDb(db)
    return list
  }

  await ensurePostgresSeeded()
  return reorderPgCollectionItems(collection, ids)
}

export async function createContactMessage(input: {
  name: string
  email: string
  message: string
}): Promise<ContactMessageItem> {
  const newMessage: ContactMessageItem = {
    id: `msg-${crypto.randomBytes(4).toString('hex')}`,
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    status: 'unread',
    createdAt: new Date().toISOString()
  }

  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    db.messages.unshift(newMessage)
    writeJsonCmsDb(db)
    return newMessage
  }

  await ensurePostgresSeeded()
  return createPgMessage(newMessage)
}

export async function recordAnalyticsEvent(input: {
  type: 'click' | 'pageview'
  key?: string
  category?: AnalyticsEventItem['category']
  label: string
  targetUrl: string
  sourcePage: string
  device?: 'mobile' | 'desktop' | 'tablet'
  browser?: string
  referrer?: string
}): Promise<AnalyticsEventItem> {
  const now = new Date().toISOString()
  const device = input.device || 'desktop'
  const category = input.category || (input.type === 'pageview' ? 'page' : 'navigation')
  const sourcePage = input.sourcePage || '/'

  const eventItem: AnalyticsEventItem = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: input.type,
    category,
    label: input.label || input.targetUrl || sourcePage,
    targetUrl: input.targetUrl || sourcePage,
    sourcePage,
    device,
    browser: input.browser || 'Browser',
    referrer: input.referrer || '',
    createdAt: now
  }

  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    if (!Array.isArray(db.analyticsEvents)) {
      db.analyticsEvents = []
    }
    db.analyticsEvents.unshift(eventItem)
    if (db.analyticsEvents.length > 3000) {
      db.analyticsEvents = db.analyticsEvents.slice(0, 3000)
    }

    if (input.type === 'pageview') {
      const cleanPath = (input.targetUrl || sourcePage || '/').split('?')[0] || '/'
      if (!db.pageCounters) db.pageCounters = {}
      const existing = db.pageCounters[cleanPath] || {
        path: cleanPath,
        title: input.label || cleanPath,
        totalViews: 0,
        mobileViews: 0,
        desktopViews: 0,
        tabletViews: 0,
        lastViewedAt: now
      }
      existing.totalViews += 1
      if (device === 'mobile') existing.mobileViews += 1
      else if (device === 'tablet') existing.tabletViews += 1
      else existing.desktopViews += 1
      existing.lastViewedAt = now
      if (input.label) existing.title = input.label
      db.pageCounters[cleanPath] = existing
    } else {
      const counterKey =
        input.key ||
        `${sourcePage}::${(input.label || input.targetUrl).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
      if (!db.linkCounters) db.linkCounters = {}
      const existing = db.linkCounters[counterKey] || {
        key: counterKey,
        label: input.label || input.targetUrl,
        category,
        targetUrl: input.targetUrl,
        sourcePage,
        totalClicks: 0,
        mobileClicks: 0,
        desktopClicks: 0,
        tabletClicks: 0,
        lastClickedAt: now
      }
      existing.totalClicks += 1
      if (device === 'mobile') existing.mobileClicks += 1
      else if (device === 'tablet') existing.tabletClicks += 1
      else existing.desktopClicks += 1
      existing.lastClickedAt = now
      if (input.label) existing.label = input.label
      if (input.targetUrl) existing.targetUrl = input.targetUrl
      if (input.category) existing.category = input.category
      db.linkCounters[counterKey] = existing
    }

    writeJsonCmsDb(db)
    return eventItem
  }

  await ensurePostgresSeeded()
  await recordPgAnalyticsEvent(eventItem, input.key)
  return eventItem
}

export async function getAnalyticsSnapshot() {
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    return {
      linkCounters: db.linkCounters || {},
      pageCounters: db.pageCounters || {},
      analyticsEvents: Array.isArray(db.analyticsEvents) ? db.analyticsEvents : []
    }
  }
  await ensurePostgresSeeded()
  return getPgAnalyticsSnapshot()
}

export async function resetAnalyticsSnapshot() {
  const seed = getDefaultSeedData()
  if (!hasDatabaseUrl()) {
    const db = readJsonCmsDb()
    db.analyticsEvents = []
    db.linkCounters = { ...seed.linkCounters }
    db.pageCounters = { ...seed.pageCounters }
    writeJsonCmsDb(db)
    return
  }
  await ensurePostgresSeeded()
  await resetPgAnalyticsSnapshot(seed.linkCounters, seed.pageCounters)
}
