import crypto from 'node:crypto'
import type { H3Event } from 'h3'
import { getCookie, setCookie, deleteCookie, createError } from 'h3'
import { findAdminUserByEmail, hashPasswordWithSalt } from './db'

const SESSION_COOKIE_NAME = 'icraft_admin_session'
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || 'icraft_ds_super_secret_key_2026_pt_nirmala_kreasi_bersama'
const IS_PRODUCTION = process.env.NODE_ENV === 'production'

if (IS_PRODUCTION && !process.env.ADMIN_SESSION_SECRET) {
  console.warn('[Auth] ADMIN_SESSION_SECRET belum disetel di environment production!')
}

export interface SessionPayload {
  userId: string
  email: string
  name: string
  role: string
  exp: number
}

export function createSessionToken(payload: Omit<SessionPayload, 'exp'>): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7 // 7 days
  }
  const dataB64 = Buffer.from(JSON.stringify(fullPayload)).toString('base64url')
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(dataB64).digest('base64url')
  return `${dataB64}.${signature}`
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 2) return null
    const [dataB64, sig] = parts
    if (!dataB64 || !sig) return null

    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(dataB64).digest('base64url')
    const sigBuf = Buffer.from(sig)
    const expectedBuf = Buffer.from(expectedSig)
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null
    }

    const payload = JSON.parse(Buffer.from(dataB64, 'base64url').toString('utf-8')) as SessionPayload
    if (Date.now() > payload.exp) {
      return null
    }
    return payload
  } catch {
    return null
  }
}

export async function verifyAdminCredentials(email: string, password: string) {
  const user = await findAdminUserByEmail(email)
  if (!user) return null

  const { hash } = hashPasswordWithSalt(password, user.salt)
  const hashBuf = Buffer.from(hash)
  const storedBuf = Buffer.from(user.passwordHash)
  if (hashBuf.length !== storedBuf.length || !crypto.timingSafeEqual(hashBuf, storedBuf)) {
    return null
  }

  return {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  }
}

export function setAdminSessionCookie(event: H3Event, token: string) {
  setCookie(event, SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7
  })
}

export function clearAdminSessionCookie(event: H3Event) {
  deleteCookie(event, SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: IS_PRODUCTION,
    path: '/',
    sameSite: 'lax'
  })
}

export function getAdminSession(event: H3Event): SessionPayload | null {
  const token = getCookie(event, SESSION_COOKIE_NAME)
  if (!token) return null
  return verifySessionToken(token)
}

export function requireAdminAuth(event: H3Event): SessionPayload {
  const session = getAdminSession(event)
  if (!session) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized: Sesi admin tidak valid atau telah berakhir.'
    })
  }
  return session
}

