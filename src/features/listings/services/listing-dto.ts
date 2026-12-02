import type { ProjectRecord, PropertyRecord } from '@prisma/client'
import type { AdminProjectDto, AdminPropertyDto } from '@/features/listings/types'
import { INVENTORY_TO_WEB, mapDbProperty } from './db-property.mapper'

// Row → admin API payload: the public web shape plus the bookkeeping the
// panel shows (publication state and timestamps).
export function propertyDto(row: PropertyRecord): AdminPropertyDto {
  return {
    ...mapDbProperty(row),
    dbStatus: row.status,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }
}

export function projectDto(row: ProjectRecord): AdminProjectDto {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameBn: row.nameBn,
    location: row.location,
    locationBn: row.locationBn,
    description: row.description,
    descriptionBn: row.descriptionBn,
    status: INVENTORY_TO_WEB[row.inventory],
    coverImage: row.coverImage,
    // gallery is a Json column (MySQL has no scalar lists): coerce to
    // the string array the DTO promises.
    gallery: Array.isArray(row.gallery)
      ? row.gallery.filter((g): g is string => typeof g === 'string')
      : [],
    videoUrl: row.videoUrl ?? null,
    totalUnits: row.totalUnits,
    deliveredAt: row.deliveredAt ? row.deliveredAt.toISOString() : null,
    propertyCount: row._count?.properties ?? 0,
    updatedAt: row.updatedAt.toISOString(),
  }
}

