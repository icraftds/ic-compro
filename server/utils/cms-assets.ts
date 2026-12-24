import { resolve } from 'node:path'

export const CMS_ASSET_TYPES: Readonly<Record<string, string>> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.gif': 'image/gif',
  '.avif': 'image/avif'
}

const uploadFolders = new Set(['team', 'clients', 'projects', 'uploads'])

export function isCmsAssetFolder(folder: string): boolean {
  return uploadFolders.has(folder)
}

export function cmsAssetDirectory(folder: string): string {
  return resolve(process.cwd(), '.data', 'cms-assets', folder)
}
