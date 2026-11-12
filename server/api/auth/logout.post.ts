import { defineEventHandler } from 'h3'
import { clearAdminSessionCookie } from '../../utils/auth'

export default defineEventHandler((event) => {
  clearAdminSessionCookie(event)
  return {
    success: true
  }
})
