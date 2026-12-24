import { open } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { createError, defineEventHandler, getRouterParam, sendStream, setResponseHeaders } from 'h3'
import { CMS_ASSET_TYPES, cmsAssetDirectory, isCmsAssetFolder } from '../../../utils/cms-assets'

export default defineEventHandler(async (event) => {
  const folder = getRouterParam(event, 'folder') || ''
  const filename = getRouterParam(event, 'filename') || ''
  const contentType = CMS_ASSET_TYPES[extname(filename)]
  const missing = createError({ statusCode: 404, statusMessage: 'Gambar tidak ditemukan.' })

  if (!isCmsAssetFolder(folder) || !/^[a-z0-9_-]+-[a-f0-9]{6}\.[a-z]+$/.test(filename) || !contentType) {
    throw missing
  }

  const file = await open(join(cmsAssetDirectory(folder), filename), 'r').catch(() => {
    throw missing
  })
  setResponseHeaders(event, {
    'Content-Type': contentType,
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Content-Security-Policy': "default-src 'none'; sandbox",
    'X-Content-Type-Options': 'nosniff'
  })
  return sendStream(event, file.createReadStream())
})
