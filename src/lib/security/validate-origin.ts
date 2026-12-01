// Same-origin guard for state-changing API routes. Behind the Hostinger
// reverse proxy, `request.url` carries the internal origin, so comparing the
// browser's Origin header against it rejects every real browser request.
// Rebuild the public origin from the forwarded headers the proxy sets (with
// the configured site URL as a fallback) and compare against that instead.
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return true
  try {
    const originUrl = new URL(origin)
    const requestUrl = new URL(request.url)
    const proto =
      request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ??
      requestUrl.protocol.replace(':', '')
    const host =
      request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() ??
      request.headers.get('host') ??
      requestUrl.host
    if (originUrl.origin === `${proto}://${host}`) return true
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    if (siteUrl && originUrl.origin === new URL(siteUrl).origin) return true
    return false
  } catch {
    return false
  }
}
