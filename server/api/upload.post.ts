import { defineEventHandler, readMultipartFormData, createError } from 'h3'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { requireAdminAuth } from '../utils/auth'

const ALLOWED_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.avif']

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const formData = await readMultipartFormData(event)
  if (!formData || formData.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tidak ada file yang diunggah.'
    })
  }

  const filePart = formData.find(part => part.name === 'file' && part.data && part.filename)
  if (!filePart || !filePart.filename) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Field file tidak ditemukan.'
    })
  }

  const folderPart = formData.find(part => part.name === 'folder')
  const folderRaw = folderPart?.data ? folderPart.data.toString('utf-8').trim() : 'uploads'
  const safeFolder = ['team', 'clients', 'projects', 'uploads'].includes(folderRaw) ? folderRaw : 'uploads'

  const ext = path.extname(filePart.filename).toLowerCase()
  if (!ALLOWED_EXT.includes(ext)) {
    throw createError({
      statusCode: 400,
      statusMessage: `Format file ${ext} tidak didukung. Gunakan PNG, JPG, WEBP, atau SVG.`
    })
  }

  const baseName = path
    .basename(filePart.filename, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 40)

  const uniqueSuffix = crypto.randomBytes(3).toString('hex')
  const finalFileName = `${baseName || 'asset'}-${uniqueSuffix}${ext}`

  const relativeDir = safeFolder === 'uploads' ? 'uploads' : `images/${safeFolder}`
  const targetDir = path.resolve(process.cwd(), 'public', relativeDir)

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true })
  }

  const fullPath = path.join(targetDir, finalFileName)
  fs.writeFileSync(fullPath, filePart.data)

  const publicUrl = `/${relativeDir}/${finalFileName}`

  return {
    success: true,
    url: publicUrl,
    filename: finalFileName
  }
})

