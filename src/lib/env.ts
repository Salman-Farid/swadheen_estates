import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().url().default('http://localhost:3000'),
  AUTH_SECRET: z.string().min(32).optional(),
  /** Vercel Blob read-write token backing the public `listing-images` store. */
  BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
  R2_PUBLIC_URL: z.string().url().optional(),
  R2_ACCOUNT_ID: z.string().optional(),
  R2_ENDPOINT: z.string().url().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_BUCKET_NAME: z.string().optional(),
  NEXT_PUBLIC_MAPBOX_TOKEN: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
})

const rawEnv = {
  DATABASE_URL: process.env.DATABASE_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
  BLOB_READ_WRITE_TOKEN: process.env.BLOB_READ_WRITE_TOKEN,
  R2_PUBLIC_URL: process.env.R2_PUBLIC_URL,
  R2_ACCOUNT_ID: process.env.R2_ACCOUNT_ID,
  R2_ENDPOINT: process.env.R2_ENDPOINT,
  R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY,
  R2_BUCKET_NAME: process.env.R2_BUCKET_NAME,
  NEXT_PUBLIC_MAPBOX_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
  TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
}

// The hPanel environment was seeded with '-' placeholders for the unset
// optional values. A non-empty placeholder wrongly switches on the feature
// gates keyed on those variables (e.g. Turnstile verification on the public
// viewing-request form, which has no Turnstile widget), so treat '-' and
// empty strings as absent.
const cleanedEnv = Object.fromEntries(
  Object.entries(rawEnv).map(([key, value]) => [
    key,
    value === '-' || value === '' ? undefined : value,
  ]),
)

export const env = envSchema.parse(cleanedEnv)
