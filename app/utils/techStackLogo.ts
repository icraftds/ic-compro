export interface TechLogoMeta {
  icon: string
  color: string
  bg: string
}

export const TECH_STACK_PRESETS: string[] = [
  'Laravel',
  'Vue.js',
  'Nuxt',
  'React',
  'Next.js',
  'PHP',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'Tailwind CSS',
  'MySQL',
  'PostgreSQL',
  'Supabase',
  'Drizzle ORM',
  'Docker',
  'Cloudflare',
  'Vercel',
  'Midtrans',
  'Figma'
]

const TECH_PATTERNS: Array<{ match: RegExp; meta: TechLogoMeta }> = [
  { match: /\b(nuxt|vue(\.js)?)\b/i, meta: { icon: 'fa-brands fa-vuejs', color: '#10b981', bg: 'rgba(16, 185, 129, 0.12)' } },
  { match: /\b(react|next(\.js)?)\b/i, meta: { icon: 'fa-brands fa-react', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' } },
  { match: /\blaravel\b/i, meta: { icon: 'fa-brands fa-laravel', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.12)' } },
  { match: /\bphp\b/i, meta: { icon: 'fa-brands fa-php', color: '#6366f1', bg: 'rgba(99, 102, 241, 0.12)' } },
  { match: /\b(node(\.js)?|express|nest)\b/i, meta: { icon: 'fa-brands fa-node-js', color: '#16a34a', bg: 'rgba(22, 163, 74, 0.12)' } },
  { match: /\b(typescript|ts)\b/i, meta: { icon: 'fa-solid fa-code', color: '#2563eb', bg: 'rgba(37, 99, 235, 0.12)' } },
  { match: /\b(javascript|js)\b/i, meta: { icon: 'fa-brands fa-js', color: '#ca8a04', bg: 'rgba(234, 179, 8, 0.14)' } },
  { match: /\bpython\b/i, meta: { icon: 'fa-brands fa-python', color: '#2563eb', bg: 'rgba(37, 99, 235, 0.12)' } },
  { match: /\b(tailwind(\s*css)?|css|scss|sass)\b/i, meta: { icon: 'fa-brands fa-css3-alt', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.12)' } },
  { match: /\bhtml\b/i, meta: { icon: 'fa-brands fa-html5', color: '#ea580c', bg: 'rgba(234, 88, 12, 0.12)' } },
  { match: /\bdocker\b/i, meta: { icon: 'fa-brands fa-docker', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' } },
  { match: /\b(figma|ui\/ux|design)\b/i, meta: { icon: 'fa-brands fa-figma', color: '#9333ea', bg: 'rgba(147, 51, 234, 0.12)' } },
  { match: /\b(git|github)\b/i, meta: { icon: 'fa-brands fa-github', color: '#0f172a', bg: 'rgba(15, 23, 42, 0.1)' } },
  { match: /\bwordpress\b/i, meta: { icon: 'fa-brands fa-wordpress', color: '#1d4ed8', bg: 'rgba(29, 78, 216, 0.12)' } },
  { match: /\b(android|flutter|mobile)\b/i, meta: { icon: 'fa-brands fa-android', color: '#16a34a', bg: 'rgba(22, 163, 74, 0.12)' } },
  { match: /\b(postgres(ql)?|mysql|supabase|drizzle(\s*orm)?|sql|database|mongo|redis|tableplus|dbngin)\b/i, meta: { icon: 'fa-solid fa-database', color: '#0284c7', bg: 'rgba(2, 132, 199, 0.12)' } },
  { match: /\b(cloud|cloudflare|hosting|server|cdn|vercel|netlify|aws)\b/i, meta: { icon: 'fa-solid fa-cloud', color: '#0ea5e9', bg: 'rgba(14, 165, 233, 0.12)' } },
  { match: /\b(seo|analytics|chart|visual|conversion|data)\b/i, meta: { icon: 'fa-solid fa-chart-line', color: '#059669', bg: 'rgba(5, 150, 105, 0.12)' } },
  { match: /\b(api|rest|graphql|mqtt|websocket|iot|esp32)\b/i, meta: { icon: 'fa-solid fa-plug', color: '#4f46e5', bg: 'rgba(79, 70, 229, 0.12)' } },
  { match: /\b(midtrans|payment|qris|stripe|doku)\b/i, meta: { icon: 'fa-solid fa-credit-card', color: '#0d9488', bg: 'rgba(13, 148, 136, 0.12)' } }
]

const FALLBACK_META: TechLogoMeta = {
  icon: 'fa-solid fa-code',
  color: '#475569',
  bg: 'rgba(71, 85, 105, 0.1)'
}

export function getTechLogo(name: string): TechLogoMeta {
  const clean = String(name || '').trim()
  for (const entry of TECH_PATTERNS) {
    if (entry.match.test(clean)) return entry.meta
  }
  return FALLBACK_META
}
