import fs from 'node:fs'
import path from 'node:path'

export interface GalleryPhoto {
  id: string
  type: 'shop' | 'work'
  alt: string
  aspect: 'portrait' | 'square' | 'landscape'
  avif?: string
  webp?: string
  fallback: string
}

export interface BarberPhotoMap {
  [slug: string]: string | null
}

export interface SiteAssets {
  hasHeroWebm: boolean
  hasHeroPoster: boolean
  barberPhotos: BarberPhotoMap
  galleryPhotos: GalleryPhoto[]
}

const PUBLIC_DIR = path.join(process.cwd(), 'public')
const IMAGE_EXTS = ['.avif', '.webp', '.jpg', '.jpeg', '.png']

function toReadableAlt(basename: string, type: 'shop' | 'work'): string {
  const cleaned = basename
    .replace(/^(shop|work)[-_]?/i, '')
    .replace(/[-_]+/g, ' ')
    .trim()
  if (type === 'shop') {
    return cleaned
      ? `Goldcomb Barbershop interior — ${cleaned}`
      : 'Goldcomb Barbershop interior in Surrey, BC'
  }
  return cleaned
    ? `Goldcomb Barbershop craft — ${cleaned}`
    : 'Precision haircut and grooming work at Goldcomb Barbershop'
}

export function getSiteAssets(): SiteAssets {
  const videoDir = path.join(PUBLIC_DIR, 'assets', 'video')
  const teamDir = path.join(PUBLIC_DIR, 'assets', 'team')
  const photosDir = path.join(PUBLIC_DIR, 'assets', 'photos')

  const hasHeroWebm = fs.existsSync(path.join(videoDir, 'hero.webm'))
  const hasHeroPoster = fs.existsSync(path.join(videoDir, 'hero-poster.jpg'))

  const slugs = ['raj', 'ak', 'mj', 'ryder', 'amid']
  const barberPhotos: BarberPhotoMap = {}
  for (const slug of slugs) {
    barberPhotos[slug] = null
  }

  if (fs.existsSync(teamDir)) {
    const teamFiles = fs.readdirSync(teamDir)
    for (const slug of slugs) {
      for (const ext of IMAGE_EXTS) {
        const match = teamFiles.find(
          (f) => f.toLowerCase() === `${slug}${ext}`
        )
        if (match) {
          barberPhotos[slug] = `/assets/team/${match}`
          break
        }
      }
    }
  }

  const galleryMap = new Map<
    string,
    {
      type: 'shop' | 'work'
      avif?: string
      webp?: string
      fallback?: string
    }
  >()

  if (fs.existsSync(photosDir)) {
    const files = fs.readdirSync(photosDir).sort((a, b) => a.localeCompare(b))
    for (const file of files) {
      const ext = path.extname(file).toLowerCase()
      if (!IMAGE_EXTS.includes(ext)) continue
      const base = path.basename(file, path.extname(file))
      const lowerBase = base.toLowerCase()
      const type: 'shop' | 'work' = lowerBase.startsWith('shop')
        ? 'shop'
        : lowerBase.startsWith('work')
          ? 'work'
          : 'work'

      const entry = galleryMap.get(lowerBase) ?? { type }
      const url = `/assets/photos/${file}`
      if (ext === '.avif') entry.avif = url
      else if (ext === '.webp') entry.webp = url
      else if (!entry.fallback) entry.fallback = url

      galleryMap.set(lowerBase, entry)
    }
  }

  const aspects: Array<'portrait' | 'square' | 'landscape'> = [
    'portrait',
    'square',
    'landscape',
    'portrait',
  ]

  const galleryPhotos: GalleryPhoto[] = []
  let idx = 0
  for (const [key, entry] of galleryMap.entries()) {
    const fallback = entry.fallback ?? entry.webp ?? entry.avif
    if (!fallback) continue
    galleryPhotos.push({
      id: key,
      type: entry.type,
      alt: toReadableAlt(key, entry.type),
      aspect: aspects[idx % aspects.length],
      avif: entry.avif,
      webp: entry.webp,
      fallback,
    })
    idx++
  }

  return {
    hasHeroWebm,
    hasHeroPoster,
    barberPhotos,
    galleryPhotos,
  }
}
