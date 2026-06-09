import { getPayload } from 'payload'
import config from '@/payload.config'

// Cache the payload instance
let cachedPayload: Awaited<ReturnType<typeof getPayload>> | null = null

export async function getPayloadClient() {
  if (cachedPayload) {
    return cachedPayload
  }
  
  cachedPayload = await getPayload({ config })
  return cachedPayload
}

// Fetch projects from Payload CMS
export async function fetchProjects() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'projects',
      limit: 100,
      sort: '-createdAt',
    })
    return docs
  } catch (error) {
    console.error('Error fetching projects from Payload:', error)
    return null
  }
}

// Fetch a single project by slug
export async function fetchProjectBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'projects',
      where: {
        slug: {
          equals: slug,
        },
      },
      limit: 1,
    })
    return docs[0] || null
  } catch (error) {
    console.error('Error fetching project from Payload:', error)
    return null
  }
}

// Fetch services from Payload CMS
export async function fetchServices() {
  try {
    const payload = await getPayloadClient()
    const { docs } = await payload.find({
      collection: 'services',
      limit: 100,
      sort: 'order',
    })
    return docs
  } catch (error) {
    console.error('Error fetching services from Payload:', error)
    return null
  }
}

// Helper to get image URL from Payload media
export function getMediaUrl(media: { url?: string } | string | null | undefined): string {
  if (!media) return ''
  if (typeof media === 'string') return media
  return media.url || ''
}
