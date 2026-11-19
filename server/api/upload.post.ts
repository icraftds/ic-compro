import { defineEventHandler, readMultipartFormData, createError } from 'h3'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { requireAdminAuth } from '../utils/auth'

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.avif': 'image/avif'
}

async function ensurePublicBucket(supabaseUrl: string, serviceKey: string, bucket: string) {
  await fetch(`${supabaseUrl}/storage/v1/bucket`, {
    method: 'POST',
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      id: bucket,
      name: bucket,
      public: true
    })
  })
}

async function uploadToSupabaseStorage(
  supabaseUrl: string,
  serviceKey: string,
  bucket: string,
  objectPath: string,
  data: Buffer,
  contentType: string
): Promise<string> {
  const cleanUrl = supabaseUrl.replace(/\/+$/, '')
  const endpoint = `${cleanUrl}/storage/v1/object/${bucket}/${objectPath}`
  const headers = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': contentType,
    'x-upsert': 'true'
  }

  let res = await fetch(endpoint, { method: 'POST', headers, body: data })
  if (!res.ok) {
    const errText = await res.text()
    if (res.status === 400 || res.status === 404 || /bucket/i.test(errText)) {
      await ensurePublicBucket(cleanUrl, serviceKey, bucket)
      res = await fetch(endpoint, { method: 'POST', headers, body: data })
    }
    if (!res.ok) {
      throw new Error(`Supabase Storage upload failed (${res.status}): ${await res.text()}`)
    }
  }

  return `${cleanUrl}/storage/v1/object/public/${bucket}/${objectPath}`
}

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const formData = await readMultipartFormData(event)
  if (!formData || formData.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tidak ada file yang diunggah.'
    })
  }

  const filePart = formData.find((part) => part.name === 'file' && part.data && part.filename)
  if (!filePart || !filePart.filename) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Field file tidak ditemukan.'
    })
  }

  const folderPart = formData.find((part) => part.name === 'folder')
  const folderRaw = folderPart?.data ? folderPart.data.toString('utf-8').trim() : 'uploads'
  const safeFolder = ['team', 'clients', 'projects', 'uploads'].includes(folderRaw) ? folderRaw : 'uploads'

  const ext = path.extname(filePart.filename).toLowerCase()
  const contentType = MIME_BY_EXT[ext]
  if (!contentType) {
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

  const supabaseUrl = process.env.SUPABASE_URL?.trim()
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const storageBucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'cms-assets'

  if (supabaseUrl && supabaseServiceKey) {
    try {
      const objectPath = `${safeFolder}/${finalFileName}`
      const publicUrl = await uploadToSupabaseStorage(
        supabaseUrl,
        supabaseServiceKey,
        storageBucket,
        objectPath,
        Buffer.from(filePart.data),
        contentType
      )
      return {
        success: true,
        url: publicUrl,
        filename: finalFileName,
        storage: 'supabase'
      }
    } catch (err: any) {
      throw createError({
        statusCode: 500,
        statusMessage: err?.message || 'Gagal mengunggah gambar ke Supabase Storage.'
      })
    }
  }

  try {
    const relativeDir = safeFolder === 'uploads' ? 'uploads' : `images/${safeFolder}`
    const targetDir = path.resolve(process.cwd(), 'public', relativeDir)
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true })
    }
    const fullPath = path.join(targetDir, finalFileName)
    fs.writeFileSync(fullPath, filePart.data)

    return {
      success: true,
      url: `/${relativeDir}/${finalFileName}`,
      filename: finalFileName,
      storage: 'local'
    }
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage:
        'Filesystem server read-only. Setel SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di Vercel untuk upload gambar ke Supabase Storage.'
    })
  }
})
