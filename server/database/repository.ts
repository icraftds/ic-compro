import { resolveSiteSettings } from '../../shared/cms-settings'
import { asc, desc, eq, inArray, sql } from 'drizzle-orm'
import { getDb, getSqlClient } from './client'
import {
  adminUsers,
  siteSettings,
  pillars,
  strengths,
  teamMembers,
  clients,
  testimonials,
  projects,
  pricingPlans,
  contactMessages,
  analyticsEvents,
  linkCounters,
  pageCounters
} from './schema'
import type {
  AdminUser,
  AnalyticsEventItem,
  ClientItem,
  CmsDatabase,
  ContactMessageItem,
  LinkClickCounter,
  PageViewCounter,
  PillarItem,
  PricingPlanItem,
  ProjectItem,
  SiteSettings,
  StrengthItem,
  TeamMemberItem,
  TestimonialItem
} from '../utils/db'

export type OrderedCollectionKey =
  | 'pillars'
  | 'strengths'
  | 'team'
  | 'clients'
  | 'testimonials'
  | 'projects'
  | 'pricing'

export type MutableCollectionKey = OrderedCollectionKey | 'messages'

const COLLECTION_TABLE_MAP = {
  pillars,
  strengths,
  team: teamMembers,
  clients,
  testimonials,
  projects,
  pricing: pricingPlans,
  messages: contactMessages
} as const

const DEFAULTS_BY_COLLECTION: Record<MutableCollectionKey, Record<string, any>> = {
  pillars: { letter: '', title: '', desc: '', orderIndex: 0, isActive: true },
  strengths: { icon: '', title: '', desc: '', tag: '', orderIndex: 0, isActive: true },
  team: {
    initial: '',
    name: '',
    shortName: '',
    role: '',
    shortRole: '',
    photo: '',
    isIdCard: false,
    objectPosition: 'center top',
    bio: '',
    skills: [],
    orderIndex: 0,
    isActive: true
  },
  clients: { name: '', shortName: '', src: '', url: null, orderIndex: 0, isActive: true },
  testimonials: {
    large: false,
    initial: '',
    author: '',
    role: '',
    review: '',
    orderIndex: 0,
    isActive: true
  },
  projects: {
    title: '',
    category: '',
    group: '',
    icon: '',
    metric: '',
    desc: '',
    stack: [],
    image: '',
    gallery: [],
    details: {},
    demoUrl: '',
    orbGradient: '',
    previewBg: '',
    orderIndex: 0,
    isActive: true
  },
  pricing: {
    badge: '',
    title: '',
    price: '',
    period: '',
    description: '',
    popular: false,
    icon: '',
    features: [],
    note: '',
    ctaText: '',
    ctaLink: '',
    orderIndex: 0,
    isActive: true
  },
  messages: {
    name: '',
    email: '',
    message: '',
    status: 'unread',
    createdAt: new Date().toISOString()
  }
}

function sanitizeCollectionRow(collection: MutableCollectionKey, input: Record<string, any>): Record<string, any> {
  const template = DEFAULTS_BY_COLLECTION[collection]
  const output: Record<string, any> = { id: String(input.id) }
  for (const [key, fallback] of Object.entries(template)) {
    const val = input[key]
    output[key] = val === undefined ? fallback : val
  }
  return output
}

function sanitizePatch(collection: MutableCollectionKey, patch: Record<string, any>): Record<string, any> {
  const allowedKeys = Object.keys(DEFAULTS_BY_COLLECTION[collection])
  const output: Record<string, any> = {}
  for (const key of allowedKeys) {
    if (key in patch && patch[key] !== undefined) {
      output[key] = patch[key]
    }
  }
  return output
}

export async function enableSupabaseRls(): Promise<void> {
  const client = getSqlClient()
  const tableNames = [
    'admin_users',
    'site_settings',
    'pillars',
    'strengths',
    'team_members',
    'clients',
    'testimonials',
    'projects',
    'pricing_plans',
    'contact_messages',
    'analytics_events',
    'link_counters',
    'page_counters'
  ]
  for (const tableName of tableNames) {
    await client.unsafe(`ALTER TABLE "${tableName}" ENABLE ROW LEVEL SECURITY;`)
  }
}

export async function seedPostgresFromData(data: CmsDatabase, options: { overwrite?: boolean } = {}): Promise<void> {
  const db = getDb()
  const overwrite = Boolean(options.overwrite)

  await db.transaction(async (tx) => {
    for (const user of data.adminUsers) {
      if (overwrite) {
        await tx
          .insert(adminUsers)
          .values(user)
          .onConflictDoUpdate({
            target: adminUsers.id,
            set: {
              email: user.email,
              name: user.name,
              role: user.role,
              passwordHash: user.passwordHash,
              salt: user.salt,
              updatedAt: user.updatedAt || new Date().toISOString()
            }
          })
      } else {
        await tx.insert(adminUsers).values(user).onConflictDoNothing()
      }
    }

    if (overwrite) {
      await tx
        .insert(siteSettings)
        .values({ id: 'default', data: data.settings, updatedAt: new Date().toISOString() })
        .onConflictDoUpdate({
          target: siteSettings.id,
          set: { data: data.settings, updatedAt: new Date().toISOString() }
        })
    } else {
      await tx
        .insert(siteSettings)
        .values({ id: 'default', data: data.settings, updatedAt: new Date().toISOString() })
        .onConflictDoNothing()
    }

    const syncRows = async (key: MutableCollectionKey, rows: Array<Record<string, any>>) => {
      const table = COLLECTION_TABLE_MAP[key] as any
      for (const row of rows) {
        const clean = sanitizeCollectionRow(key, row)
        if (overwrite) {
          const { id: _id, ...rest } = clean
          await tx.insert(table).values(clean).onConflictDoUpdate({ target: table.id, set: rest })
        } else {
          await tx.insert(table).values(clean).onConflictDoNothing()
        }
      }
    }

    await syncRows('pillars', data.pillars)
    await syncRows('strengths', data.strengths)
    await syncRows('team', data.team)
    await syncRows('clients', data.clients)
    await syncRows('testimonials', data.testimonials)
    await syncRows('projects', data.projects)
    await syncRows('pricing', data.pricing)
    await syncRows('messages', data.messages)

    for (const evt of data.analyticsEvents) {
      const cleanEvt = { ...evt, referrer: evt.referrer ?? '' }
      await tx.insert(analyticsEvents).values(cleanEvt).onConflictDoNothing()
    }

    for (const counter of Object.values(data.linkCounters || {})) {
      if (overwrite) {
        await tx
          .insert(linkCounters)
          .values(counter)
          .onConflictDoUpdate({ target: linkCounters.key, set: counter })
      } else {
        await tx.insert(linkCounters).values(counter).onConflictDoNothing()
      }
    }

    for (const counter of Object.values(data.pageCounters || {})) {
      if (overwrite) {
        await tx
          .insert(pageCounters)
          .values(counter)
          .onConflictDoUpdate({ target: pageCounters.path, set: counter })
      } else {
        await tx.insert(pageCounters).values(counter).onConflictDoNothing()
      }
    }
  })
}

export async function readAllFromPostgres(): Promise<CmsDatabase> {
  const db = getDb()
  const users = await db.select().from(adminUsers)
  const settingsRow = await db.select().from(siteSettings).where(eq(siteSettings.id, 'default')).limit(1)
  const pillarRows = await db.select().from(pillars).orderBy(asc(pillars.orderIndex))
  const strengthRows = await db.select().from(strengths).orderBy(asc(strengths.orderIndex))
  const teamRows = await db.select().from(teamMembers).orderBy(asc(teamMembers.orderIndex))
  const clientRows = await db.select().from(clients).orderBy(asc(clients.orderIndex))
  const testimonialRows = await db.select().from(testimonials).orderBy(asc(testimonials.orderIndex))
  const projectRows = await db.select().from(projects).orderBy(asc(projects.orderIndex))
  const pricingRows = await db.select().from(pricingPlans).orderBy(asc(pricingPlans.orderIndex))
  const messageRows = await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt))
  const eventRows = await db.select().from(analyticsEvents).orderBy(desc(analyticsEvents.createdAt)).limit(3000)
  const linkRows = await db.select().from(linkCounters)
  const pageRows = await db.select().from(pageCounters)

  const linkMap: Record<string, LinkClickCounter> = {}
  for (const row of linkRows) linkMap[row.key] = row

  const pageMap: Record<string, PageViewCounter> = {}
  for (const row of pageRows) pageMap[row.path] = row

  return {
    adminUsers: users as AdminUser[],
    settings: resolveSiteSettings(settingsRow[0]?.data as Partial<SiteSettings> | undefined),
    pillars: pillarRows as PillarItem[],
    strengths: strengthRows as StrengthItem[],
    team: teamRows as TeamMemberItem[],
    clients: clientRows as ClientItem[],
    testimonials: testimonialRows as TestimonialItem[],
    projects: projectRows as ProjectItem[],
    pricing: pricingRows as PricingPlanItem[],
    messages: messageRows as ContactMessageItem[],
    analyticsEvents: eventRows as AnalyticsEventItem[],
    linkCounters: linkMap,
    pageCounters: pageMap
  }
}

export async function readPublicCmsFromPostgres(
  includeAll: boolean
): Promise<{
  settings: SiteSettings
  pillars: PillarItem[]
  strengths: StrengthItem[]
  team: TeamMemberItem[]
  clients: ClientItem[]
  testimonials: TestimonialItem[]
  projects: ProjectItem[]
  pricing: PricingPlanItem[]
  messages?: ContactMessageItem[]
}> {
  const client = getSqlClient()
  const activeFilter = includeAll ? client`TRUE` : client`is_active = TRUE`

  const [row] = await client`
    SELECT
      (SELECT data FROM site_settings WHERE id = 'default' LIMIT 1) AS settings,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'letter', letter,
          'title', title,
          'desc', "desc",
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM pillars WHERE ${activeFilter}
      ), '[]'::json) AS pillars,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'icon', icon,
          'title', title,
          'desc', "desc",
          'tag', tag,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM strengths WHERE ${activeFilter}
      ), '[]'::json) AS strengths,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'initial', initial,
          'name', name,
          'shortName', short_name,
          'role', role,
          'shortRole', short_role,
          'photo', photo,
          'isIdCard', is_id_card,
          'objectPosition', object_position,
          'bio', bio,
          'skills', skills,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM team_members WHERE ${activeFilter}
      ), '[]'::json) AS team,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'name', name,
          'shortName', short_name,
          'src', src,
          'url', url,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM clients WHERE ${activeFilter}
      ), '[]'::json) AS clients,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'large', large,
          'initial', initial,
          'author', author,
          'role', role,
          'review', review,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM testimonials WHERE ${activeFilter}
      ), '[]'::json) AS testimonials,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'title', title,
          'category', category,
          'group', "group",
          'icon', icon,
          'metric', metric,
          'desc', "desc",
          'stack', stack,
          'image', image,
          'gallery', COALESCE(gallery, '[]'::jsonb),
          'details', COALESCE(details, '{}'::jsonb),
          'demoUrl', demo_url,
          'orbGradient', orb_gradient,
          'previewBg', preview_bg,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM projects WHERE ${activeFilter}
      ), '[]'::json) AS projects,
      COALESCE((
        SELECT json_agg(json_build_object(
          'id', id,
          'badge', badge,
          'title', title,
          'price', price,
          'period', period,
          'description', description,
          'popular', popular,
          'icon', icon,
          'features', features,
          'note', note,
          'ctaText', cta_text,
          'ctaLink', cta_link,
          'orderIndex', order_index,
          'isActive', is_active
        ) ORDER BY order_index ASC)
        FROM pricing_plans WHERE ${activeFilter}
      ), '[]'::json) AS pricing,
      ${
        includeAll
          ? client`COALESCE((
              SELECT json_agg(json_build_object(
                'id', id,
                'name', name,
                'email', email,
                'message', message,
                'status', status,
                'createdAt', created_at
              ) ORDER BY created_at DESC)
              FROM contact_messages
            ), '[]'::json)`
          : client`NULL::json`
      } AS messages
  `

  const result: any = {
    settings: resolveSiteSettings(row?.settings as Partial<SiteSettings> | undefined),
    pillars: row?.pillars || [],
    strengths: row?.strengths || [],
    team: row?.team || [],
    clients: row?.clients || [],
    testimonials: row?.testimonials || [],
    projects: row?.projects || [],
    pricing: row?.pricing || []
  }
  if (includeAll) {
    result.messages = row?.messages || []
  }
  return result
}

export async function findPgAdminByEmail(email: string): Promise<AdminUser | null> {
  const db = getDb()
  const rows = await db
    .select()
    .from(adminUsers)
    .where(sql`lower(${adminUsers.email}) = lower(${email.trim()})`)
    .limit(1)
  return (rows[0] as AdminUser) || null
}

export async function findPgAdminByIdOrEmail(id: string, email: string): Promise<AdminUser | null> {
  const db = getDb()
  const rows = await db
    .select()
    .from(adminUsers)
    .where(sql`${adminUsers.id} = ${id} OR lower(${adminUsers.email}) = lower(${email})`)
    .limit(1)
  return (rows[0] as AdminUser) || null
}

export async function updatePgAdmin(id: string, patch: Partial<AdminUser>): Promise<AdminUser | null> {
  const db = getDb()
  const [updated] = await db
    .update(adminUsers)
    .set({ ...patch, updatedAt: new Date().toISOString() })
    .where(eq(adminUsers.id, id))
    .returning()
  return (updated as AdminUser) || null
}

export async function updatePgSettings(patch: Partial<SiteSettings>): Promise<SiteSettings> {
  const db = getDb()
  const updatedAt = new Date().toISOString()
  const [row] = await db
    .insert(siteSettings)
    .values({ id: 'default', data: patch, updatedAt })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: { data: sql`${siteSettings.data} || excluded.data`, updatedAt }
    })
    .returning({ data: siteSettings.data })
  if (!row) throw new Error('Site settings were not saved.')
  return resolveSiteSettings(row.data as Partial<SiteSettings>)
}

export async function createPgCollectionItem(
  collection: OrderedCollectionKey,
  item: Record<string, any>
): Promise<Record<string, any>> {
  const db = getDb()
  const table = COLLECTION_TABLE_MAP[collection] as any
  const existing = await db.select({ maxOrder: sql<number>`coalesce(max(${table.orderIndex}), 0)` }).from(table)
  const maxOrder = existing[0]?.maxOrder ?? 0

  const clean = sanitizeCollectionRow(collection, {
    ...item,
    isActive: item.isActive !== undefined ? Boolean(item.isActive) : true,
    orderIndex: item.orderIndex !== undefined ? Number(item.orderIndex) : maxOrder + 1
  })
  const [created] = await db.insert(table).values(clean).returning()
  return created as Record<string, any>
}

export async function updatePgCollectionItem(
  collection: MutableCollectionKey,
  id: string,
  patch: Record<string, any>
): Promise<Record<string, any> | null> {
  const db = getDb()
  const table = COLLECTION_TABLE_MAP[collection] as any
  const cleanPatch = sanitizePatch(collection, patch)
  if (Object.keys(cleanPatch).length === 0) {
    const existing = await db.select().from(table).where(eq(table.id, id)).limit(1)
    return (existing[0] as Record<string, any>) || null
  }
  const [updated] = await db.update(table).set(cleanPatch).where(eq(table.id, id)).returning()
  return (updated as Record<string, any>) || null
}

export async function deletePgCollectionItem(
  collection: MutableCollectionKey,
  id: string
): Promise<Record<string, any> | null> {
  const db = getDb()
  const table = COLLECTION_TABLE_MAP[collection] as any
  const [deleted] = await db.delete(table).where(eq(table.id, id)).returning()
  return (deleted as Record<string, any>) || null
}

export async function reorderPgCollectionItems(
  collection: OrderedCollectionKey,
  ids: string[]
): Promise<Array<Record<string, any>>> {
  const db = getDb()
  const table = COLLECTION_TABLE_MAP[collection] as any
  return db.transaction(async (tx) => {
    if (ids.length) {
      const positions = ids.map((id, index) => sql`when ${id} then ${index + 1}::integer`)
      await tx.update(table)
        .set({ orderIndex: sql`case ${table.id} ${sql.join(positions, sql` `)} else ${table.orderIndex} end` })
        .where(inArray(table.id, ids))
    }
    return await tx.select().from(table).orderBy(asc(table.orderIndex), asc(table.id)) as Array<Record<string, any>>
  })
}

export async function createPgMessage(msg: ContactMessageItem): Promise<ContactMessageItem> {
  const db = getDb()
  const [created] = await db.insert(contactMessages).values(msg).returning()
  return created as ContactMessageItem
}

export async function recordPgAnalyticsEvent(eventItem: AnalyticsEventItem, counterKey?: string): Promise<void> {
  const db = getDb()
  const device = eventItem.device || 'desktop'
  const mobileInc = device === 'mobile' ? 1 : 0
  const tabletInc = device === 'tablet' ? 1 : 0
  const desktopInc = device === 'desktop' ? 1 : 0

  await db.insert(analyticsEvents).values({
    ...eventItem,
    referrer: eventItem.referrer ?? ''
  })

  if (eventItem.type === 'pageview') {
    const cleanPath = (eventItem.targetUrl || eventItem.sourcePage || '/').split('?')[0] || '/'
    const title = eventItem.label || cleanPath
    await db
      .insert(pageCounters)
      .values({
        path: cleanPath,
        title,
        totalViews: 1,
        mobileViews: mobileInc,
        desktopViews: desktopInc,
        tabletViews: tabletInc,
        lastViewedAt: eventItem.createdAt
      })
      .onConflictDoUpdate({
        target: pageCounters.path,
        set: {
          title: sql`CASE WHEN ${title} <> '' THEN ${title} ELSE ${pageCounters.title} END`,
          totalViews: sql`${pageCounters.totalViews} + 1`,
          mobileViews: sql`${pageCounters.mobileViews} + ${mobileInc}`,
          desktopViews: sql`${pageCounters.desktopViews} + ${desktopInc}`,
          tabletViews: sql`${pageCounters.tabletViews} + ${tabletInc}`,
          lastViewedAt: eventItem.createdAt
        }
      })
  } else {
    const key =
      counterKey ||
      `${eventItem.sourcePage}::${(eventItem.label || eventItem.targetUrl).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

    await db
      .insert(linkCounters)
      .values({
        key,
        label: eventItem.label || eventItem.targetUrl,
        category: eventItem.category,
        targetUrl: eventItem.targetUrl,
        sourcePage: eventItem.sourcePage,
        totalClicks: 1,
        mobileClicks: mobileInc,
        desktopClicks: desktopInc,
        tabletClicks: tabletInc,
        lastClickedAt: eventItem.createdAt
      })
      .onConflictDoUpdate({
        target: linkCounters.key,
        set: {
          label: eventItem.label || eventItem.targetUrl,
          targetUrl: eventItem.targetUrl,
          category: eventItem.category,
          totalClicks: sql`${linkCounters.totalClicks} + 1`,
          mobileClicks: sql`${linkCounters.mobileClicks} + ${mobileInc}`,
          desktopClicks: sql`${linkCounters.desktopClicks} + ${desktopInc}`,
          tabletClicks: sql`${linkCounters.tabletClicks} + ${tabletInc}`,
          lastClickedAt: eventItem.createdAt
        }
      })
  }
}

export async function getPgAnalyticsSnapshot(): Promise<{
  linkCounters: Record<string, LinkClickCounter>
  pageCounters: Record<string, PageViewCounter>
  analyticsEvents: AnalyticsEventItem[]
}> {
  const db = getDb()
  const linkRows = await db.select().from(linkCounters)
  const pageRows = await db.select().from(pageCounters)
  const eventRows = await db.select().from(analyticsEvents).orderBy(desc(analyticsEvents.createdAt)).limit(3000)

  const links: Record<string, LinkClickCounter> = {}
  for (const r of linkRows) links[r.key] = r

  const pages: Record<string, PageViewCounter> = {}
  for (const r of pageRows) pages[r.path] = r

  return {
    linkCounters: links,
    pageCounters: pages,
    analyticsEvents: eventRows as AnalyticsEventItem[]
  }
}

export async function resetPgAnalyticsSnapshot(
  defaultLinks: Record<string, LinkClickCounter>,
  defaultPages: Record<string, PageViewCounter>
): Promise<void> {
  const db = getDb()
  await db.transaction(async (tx) => {
    await tx.delete(analyticsEvents)
    await tx.delete(linkCounters)
    await tx.delete(pageCounters)

    for (const c of Object.values(defaultLinks)) {
      await tx.insert(linkCounters).values(c)
    }
    for (const p of Object.values(defaultPages)) {
      await tx.insert(pageCounters).values(p)
    }
  })
}
