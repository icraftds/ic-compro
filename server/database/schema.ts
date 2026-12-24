import {
  pgTable,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
  index
} from 'drizzle-orm/pg-core'

export const adminUsers = pgTable('admin_users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: text('role').notNull().default('Superadmin'),
  passwordHash: text('password_hash').notNull(),
  salt: text('salt').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().defaultNow()
})

export const siteSettings = pgTable('site_settings', {
  id: text('id').primaryKey().default('default'),
  data: jsonb('data').$type<Record<string, any>>().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' }).notNull().defaultNow()
})

export const pillars = pgTable(
  'pillars',
  {
    id: text('id').primaryKey(),
    letter: text('letter').notNull(),
    title: text('title').notNull(),
    desc: text('desc').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('pillars_order_idx').on(table.orderIndex)]
)

export const strengths = pgTable(
  'strengths',
  {
    id: text('id').primaryKey(),
    icon: text('icon').notNull(),
    title: text('title').notNull(),
    desc: text('desc').notNull(),
    tag: text('tag').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('strengths_order_idx').on(table.orderIndex)]
)

export const teamMembers = pgTable(
  'team_members',
  {
    id: text('id').primaryKey(),
    initial: text('initial').notNull(),
    name: text('name').notNull(),
    shortName: text('short_name').notNull(),
    role: text('role').notNull(),
    shortRole: text('short_role').notNull(),
    photo: text('photo').notNull().default(''),
    isIdCard: boolean('is_id_card').notNull().default(false),
    objectPosition: text('object_position').notNull().default('center top'),
    bio: text('bio').notNull().default(''),
    skills: jsonb('skills').$type<string[]>().notNull().default([]),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('team_members_order_idx').on(table.orderIndex)]
)

export const clients = pgTable(
  'clients',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    shortName: text('short_name').notNull(),
    src: text('src').notNull(),
    url: text('url'),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('clients_order_idx').on(table.orderIndex)]
)

export const testimonials = pgTable(
  'testimonials',
  {
    id: text('id').primaryKey(),
    large: boolean('large').notNull().default(false),
    initial: text('initial').notNull(),
    author: text('author').notNull(),
    role: text('role').notNull(),
    review: text('review').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('testimonials_order_idx').on(table.orderIndex)]
)

export const projects = pgTable(
  'projects',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    category: text('category').notNull(),
    group: text('group').notNull(),
    icon: text('icon').notNull(),
    metric: text('metric').notNull(),
    desc: text('desc').notNull(),
    stack: jsonb('stack').$type<string[]>().notNull().default([]),
    image: text('image').default(''),
    gallery: jsonb('gallery').$type<string[]>().notNull().default([]),
    details: jsonb('details').$type<Record<string, any>>().notNull().default({}),
    demoUrl: text('demo_url').default(''),
    orbGradient: text('orb_gradient').notNull(),
    previewBg: text('preview_bg').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('projects_order_idx').on(table.orderIndex)]
)

export const pricingPlans = pgTable(
  'pricing_plans',
  {
    id: text('id').primaryKey(),
    badge: text('badge').notNull(),
    title: text('title').notNull(),
    price: text('price').notNull(),
    period: text('period').notNull(),
    description: text('description').notNull(),
    popular: boolean('popular').notNull().default(false),
    icon: text('icon').notNull(),
    features: jsonb('features').$type<Array<{ text: string; included: boolean }>>().notNull().default([]),
    note: text('note').notNull().default(''),
    ctaText: text('cta_text').notNull(),
    ctaLink: text('cta_link').notNull(),
    orderIndex: integer('order_index').notNull().default(0),
    isActive: boolean('is_active').notNull().default(true)
  },
  (table) => [index('pricing_plans_order_idx').on(table.orderIndex)]
)

export const contactMessages = pgTable(
  'contact_messages',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull(),
    message: text('message').notNull(),
    status: text('status').notNull().default('unread'),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().defaultNow()
  },
  (table) => [index('contact_messages_created_idx').on(table.createdAt)]
)

export const analyticsEvents = pgTable(
  'analytics_events',
  {
    id: text('id').primaryKey(),
    type: text('type').notNull(),
    category: text('category').notNull(),
    label: text('label').notNull(),
    targetUrl: text('target_url').notNull(),
    sourcePage: text('source_page').notNull(),
    device: text('device').notNull(),
    browser: text('browser').notNull(),
    referrer: text('referrer').default(''),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' }).notNull().defaultNow()
  },
  (table) => [index('analytics_events_created_idx').on(table.createdAt)]
)

export const linkCounters = pgTable('link_counters', {
  key: text('key').primaryKey(),
  label: text('label').notNull(),
  category: text('category').notNull(),
  targetUrl: text('target_url').notNull(),
  sourcePage: text('source_page').notNull(),
  totalClicks: integer('total_clicks').notNull().default(0),
  mobileClicks: integer('mobile_clicks').notNull().default(0),
  desktopClicks: integer('desktop_clicks').notNull().default(0),
  tabletClicks: integer('tablet_clicks').notNull().default(0),
  lastClickedAt: text('last_clicked_at').notNull().default('')
})

export const pageCounters = pgTable('page_counters', {
  path: text('path').primaryKey(),
  title: text('title').notNull(),
  totalViews: integer('total_views').notNull().default(0),
  mobileViews: integer('mobile_views').notNull().default(0),
  desktopViews: integer('desktop_views').notNull().default(0),
  tabletViews: integer('tablet_views').notNull().default(0),
  lastViewedAt: text('last_viewed_at').notNull().default('')
})
