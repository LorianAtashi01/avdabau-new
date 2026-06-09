'use server'

import { getPayload } from 'payload'
import config from '@/payload.config'
import { projects as staticProjects, services as staticServices, type Project } from '@/data/content'

// Types for Payload data
type PayloadMedia = {
  url?: string
  alt?: string
}

type PayloadProject = {
  id: string
  title: string
  slug: string
  category: string
  description: string
  content?: unknown
  location?: string
  year?: number
  featuredImage: PayloadMedia | string
  gallery?: Array<{
    image: PayloadMedia | string
    caption?: string
  }>
  featured?: boolean
}

// Transform Payload project to frontend format
function transformPayloadProject(doc: PayloadProject): Project {
  const getImageUrl = (media: PayloadMedia | string | undefined): string => {
    if (!media) return ''
    if (typeof media === 'string') return media
    return media.url || ''
  }

  const getImageAlt = (media: PayloadMedia | string | undefined, fallback: string): string => {
    if (!media) return fallback
    if (typeof media === 'string') return fallback
    return media.alt || fallback
  }

  return {
    id: doc.id,
    title: doc.title,
    slug: doc.slug,
    category: doc.category,
    description: doc.description,
    content: typeof doc.content === 'string' ? doc.content : undefined,
    location: doc.location,
    year: doc.year,
    featuredImage: {
      url: getImageUrl(doc.featuredImage),
      alt: getImageAlt(doc.featuredImage, doc.title),
    },
    gallery: doc.gallery?.map(item => ({
      url: getImageUrl(item.image),
      alt: item.caption || getImageAlt(item.image, doc.title),
    })),
    featured: doc.featured,
  }
}

// Get all projects - tries Payload first, falls back to static
export async function getProjects(): Promise<Project[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      limit: 100,
      sort: '-createdAt',
    })
    
    if (docs && docs.length > 0) {
      return docs.map(doc => transformPayloadProject(doc as unknown as PayloadProject))
    }
  } catch (error) {
    console.log('Using static projects (Payload not available or empty)')
  }
  
  return staticProjects
}

// Get single project by slug
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      where: {
        slug: { equals: slug },
      },
      limit: 1,
    })
    
    if (docs && docs.length > 0) {
      return transformPayloadProject(docs[0] as unknown as PayloadProject)
    }
  } catch (error) {
    console.log('Using static project (Payload not available)')
  }
  
  // Fallback to static
  const staticProject = staticProjects.find(p => p.slug === slug)
  return staticProject || null
}

// Get featured projects
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'projects',
      where: {
        featured: { equals: true },
      },
      limit: 6,
    })
    
    if (docs && docs.length > 0) {
      return docs.map(doc => transformPayloadProject(doc as unknown as PayloadProject))
    }
  } catch (error) {
    console.log('Using static featured projects')
  }
  
  return staticProjects.filter(p => p.featured)
}

// Get services
export async function getServices() {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'services',
      limit: 100,
      sort: 'order',
    })
    
    if (docs && docs.length > 0) {
      return docs
    }
  } catch (error) {
    console.log('Using static services')
  }
  
  return staticServices
}
