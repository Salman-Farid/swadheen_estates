import type { PropertyStatus } from './property'

// Web-facing project shape — the DB Project model plus derived counts, shared
// by the public Projects section and the admin panel.
export type Project = {
  id: string
  slug: string
  name: string
  nameBn?: string
  location: string
  locationBn?: string
  description: string
  descriptionBn?: string
  // Availability, same vocabulary as property listings.
  status?: PropertyStatus
  coverImage: string
  gallery?: string[]
  videoUrl?: string | null
  totalUnits: number
  deliveredAt?: string | null
  propertyCount?: number
  updatedAt?: string
}
