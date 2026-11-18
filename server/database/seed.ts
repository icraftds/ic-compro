import fs from 'node:fs'
import path from 'node:path'
import { getDefaultSeedData, type CmsDatabase } from '../utils/db'
import { enableSupabaseRls, seedPostgresFromData } from './repository'

function loadDotEnvIfPresent() {
  for (const fileName of ['.env.local', '.env']) {
    const filePath = path.resolve(process.cwd(), fileName)
    if (!fs.existsSync(filePath)) continue
    const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/)
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const eqIdx = trimmed.indexOf('=')
      if (eqIdx === -1) continue
      const key = trimmed.slice(0, eqIdx).trim()
      let val = trimmed.slice(eqIdx + 1).trim()
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1)
      }
      if (!process.env[key]) {
        process.env[key] = val
      }
    }
  }
}

function loadJsonSource(): CmsDatabase {
  const defaults = getDefaultSeedData()
  const jsonFile = path.resolve(process.cwd(), '.data', 'icraft-cms.json')
  if (!fs.existsSync(jsonFile)) {
    console.log('[DB Seed] .data/icraft-cms.json tidak ditemukan, memakai default seed.')
    return defaults
  }

  const parsed = JSON.parse(fs.readFileSync(jsonFile, 'utf-8')) as Partial<CmsDatabase>
  return {
    adminUsers: parsed.adminUsers?.length ? parsed.adminUsers : defaults.adminUsers,
    settings: { ...defaults.settings, ...(parsed.settings || {}) },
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
}

async function main() {
  loadDotEnvIfPresent()
  if (!process.env.DATABASE_URL) {
    console.error('[DB Seed] Error: DATABASE_URL belum disetel di environment atau .env')
    process.exit(1)
  }

  const data = loadJsonSource()
  console.log('[DB Seed] Mengaktifkan Row Level Security (RLS) pada semua tabel...')
  await enableSupabaseRls()

  console.log(
    `[DB Seed] Mengimpor data ke PostgreSQL (${data.team.length} tim, ${data.projects.length} proyek, ${data.clients.length} klien, ${data.pricing.length} paket, ${data.messages.length} pesan, ${data.analyticsEvents.length} analytics events)...`
  )
  await seedPostgresFromData(data, { overwrite: true })

  console.log('[DB Seed] Selesai! Seluruh tabel PostgreSQL dan data Compro sudah siap.')
  process.exit(0)
}

main().catch((err) => {
  console.error('[DB Seed] Gagal:', err)
  process.exit(1)
})
