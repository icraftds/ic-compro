import postgres from 'postgres'
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js'
import * as schema from './schema'

let sqlClient: ReturnType<typeof postgres> | null = null
let drizzleInstance: PostgresJsDatabase<typeof schema> | null = null

export function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0)
}

export function getSqlClient(): ReturnType<typeof postgres> {
  const url = process.env.DATABASE_URL?.trim()
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not set.')
  }
  if (!sqlClient) {
    const isLocal = url.includes('localhost') || url.includes('127.0.0.1')
    sqlClient = postgres(url, {
      prepare: false,
      fetch_types: false,
      ssl: isLocal ? false : 'require',
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10
    })
  }
  return sqlClient
}

export function getDb(): PostgresJsDatabase<typeof schema> {
  if (!drizzleInstance) {
    drizzleInstance = drizzle(getSqlClient(), { schema })
  }
  return drizzleInstance
}
