/**
 * Automatic website preview & metadata helpers.
 * Given any website URL, derives a clean domain, fallback title, favicon,
 * and an ordered cascade of live desktop screenshot URLs.
 */

export function normalizeWebsiteUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!trimmed) return 'https://myitsoft.com'
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function extractDomain(rawUrl: string): string {
  try {
    const parsed = new URL(normalizeWebsiteUrl(rawUrl))
    return parsed.hostname.replace(/^www\./i, '')
  } catch {
    return rawUrl.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0] || rawUrl
  }
}

export function deriveTitleFromUrl(rawUrl: string): string {
  const domain = extractDomain(rawUrl)
  const base = domain.split('.')[0] || domain
  return base
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

export function getFaviconUrl(rawUrl: string): string {
  const domain = extractDomain(rawUrl)
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`
}

/**
 * Returns an ordered list of live preview screenshot URLs for a website.
 * If an explicit `customImage` is provided, it takes priority.
 */
export function getPreviewImageCandidates(
  rawUrl: string,
  customImage?: string,
  size: 'card' | 'modal' = 'card',
): string[] {
  const normalized = normalizeWebsiteUrl(rawUrl)
  const encoded = encodeURIComponent(normalized)
  const w = size === 'modal' ? 1440 : 1280
  const h = size === 'modal' ? 900 : 800

  const candidates: string[] = []
  if (customImage) {
    candidates.push(customImage)
  }

  // Primary: WordPress mShots (waits for full page & images to render; SitePreviewImage auto-retries any 400x300 placeholder)
  candidates.push(`https://s0.wp.com/mshots/v1/${encoded}?w=${w}&h=${h}`)
  // Secondary: thum.io with 3s wait so dynamic images finish loading
  candidates.push(`https://image.thum.io/get/wait/3/width/${w}/crop/${h}/noanimate/${normalized}`)

  return candidates
}
