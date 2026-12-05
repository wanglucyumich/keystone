import { getPayload } from "payload"
import config from "@payload-config"
import type { Config } from "@/payload-types"

type CollectionSlug = keyof Config["collections"]

/**
 * Get the Payload instance configured for this project.
 * Use this in server components and route handlers.
 */
export async function getPayloadClient() {
  const payloadConfig = await config
  return getPayload({ config: payloadConfig })
}

/**
 * Find a single document by slug in any collection.
 * Returns the document if found, or null if not found.
 */
export async function findBySlug<T extends CollectionSlug>(
  collection: T,
  slug: string,
  options?: {
    /** Include draft documents (default: false, only published) */
    draft?: boolean
    /** Relationship population depth (default: 2) */
    depth?: number
  },
): Promise<Config["collections"][T] | null> {
  const payload = await getPayloadClient()
  const { draft = false, depth = 2 } = options ?? {}

  const result = await payload.find({
    collection,
    overrideAccess: false,
    where: {
      slug: { equals: slug },
    },
    depth,
    limit: 1,
    draft,
  })

  return result.docs[0] as Config["collections"][T] ?? null
}

/**
 * Find a single document by a custom field value.
 * Returns the document if found, or null if not found.
 */
export async function findByField<T extends CollectionSlug>(
  collection: T,
  field: string,
  value: string,
  options?: {
    /** Include draft documents (default: false, only published) */
    draft?: boolean
    /** Relationship population depth (default: 2) */
    depth?: number
  },
): Promise<Config["collections"][T] | null> {
  const payload = await getPayloadClient()
  const { draft = false, depth = 2 } = options ?? {}

  const result = await payload.find({
    collection,
    overrideAccess: false,
    where: {
      [field]: { equals: value },
    },
    depth,
    limit: 1,
    draft,
  })

  return result.docs[0] as Config["collections"][T] ?? null
}
