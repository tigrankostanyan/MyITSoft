import { memo, useEffect, useMemo, useRef, useState } from 'react'
import { Globe } from 'lucide-react'
import {
  extractDomain,
  getFaviconUrl,
  getPreviewImageCandidates,
} from '~/lib/sitePreview'

interface SitePreviewImageProps {
  url: string
  title: string
  customImage?: string
  accent?: string
  size?: 'card' | 'modal'
  loadingLabel: string
  className?: string
  imgClassName?: string
}

/**
 * Automatically captures and displays a live desktop screenshot for any website URL,
 * with a multi-provider fallback cascade and a branded architectural fallback.
 */
export const SitePreviewImage = memo(function SitePreviewImage({
  url,
  title,
  customImage,
  accent = '#3b9eff',
  size = 'card',
  loadingLabel,
  className = '',
  imgClassName = '',
}: SitePreviewImageProps) {
  const candidates = useMemo(
    () => getPreviewImageCandidates(url, customImage, size),
    [url, customImage, size],
  )
  const domain = useMemo(() => extractDomain(url), [url])
  const faviconUrl = useMemo(() => getFaviconUrl(url), [url])

  const [candidateIdx, setCandidateIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [faviconBroken, setFaviconBroken] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setCandidateIdx(0)
    setLoaded(false)
    setFaviconBroken(false)
    setRetryCount(0)
  }, [url, customImage, size])

  const baseSrc = candidates[candidateIdx]
  const currentSrc =
    baseSrc && retryCount > 0 && baseSrc.includes('mshots')
      ? `${baseSrc}&_r=${retryCount}`
      : baseSrc
  const allFailed = candidateIdx >= candidates.length

  const handleImageLoad = (img: HTMLImageElement | null) => {
    if (!img || img.naturalWidth === 0) return
    // Detect WordPress mShots "Generating Preview..." placeholder (400x300) and retry cleanly
    if (
      currentSrc?.includes('mshots') &&
      img.naturalWidth <= 400 &&
      img.naturalHeight <= 300 &&
      retryCount < 3
    ) {
      window.setTimeout(() => {
        setRetryCount((r) => r + 1)
      }, 3500)
      return
    }
    setLoaded(true)
  }

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) {
      handleImageLoad(img)
    }
  }, [currentSrc])

  const handleError = () => {
    setLoaded(false)
    setCandidateIdx((prev) => prev + 1)
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#060b18] ${className}`}
    >
      {/* Ambient backdrop while loading or if fallback is shown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            `radial-gradient(ellipse 75% 65% at 50% 25%, ${accent}26 0%, transparent 72%)`,
            'radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          ].join(', '),
          backgroundSize: '100% 100%, 22px 22px',
        }}
      />

      {/* Shimmer loading state */}
      {!allFailed && !loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#070d1c]/80 px-4 text-center">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.05] shadow-lg">
            {!faviconBroken ? (
              <img
                src={faviconUrl}
                alt=""
                width={22}
                height={22}
                onError={() => setFaviconBroken(true)}
                className="h-5 w-5 rounded-sm object-contain"
              />
            ) : (
              <Globe className="h-5 w-5 text-[#3b9eff]" aria-hidden="true" />
            )}
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-2xl border border-[#3b9eff]/30 opacity-50" />
          </div>
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-blue-200/70 uppercase">
            {loadingLabel}
          </span>
        </div>
      )}

      {/* Live auto-captured screenshot */}
      {!allFailed && currentSrc && (
        <img
          ref={imgRef}
          key={currentSrc}
          src={currentSrc}
          alt={`${title} — ${domain}`}
          loading="eager"
          decoding="async"
          onLoad={(e) => handleImageLoad(e.currentTarget)}
          onError={handleError}
          className={`relative z-[5] h-full w-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imgClassName}`}
        />
      )}

      {/* Branded architectural fallback if all screenshot services are unreachable */}
      {allFailed && (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3.5 px-6 text-center">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#0c1630]/90 shadow-xl"
            style={{ boxShadow: `0 12px 36px -8px ${accent}55` }}
          >
            {!faviconBroken ? (
              <img
                src={faviconUrl}
                alt=""
                width={28}
                height={28}
                onError={() => setFaviconBroken(true)}
                className="h-7 w-7 rounded object-contain"
              />
            ) : (
              <Globe className="h-7 w-7 text-[#3b9eff]" aria-hidden="true" />
            )}
          </div>
          <div>
            <div className="font-heading text-base font-bold tracking-tight text-white">
              {title}
            </div>
            <div className="mt-1 font-mono-tech text-[11px] tracking-[0.12em] text-blue-300/75">
              {domain}
            </div>
          </div>
        </div>
      )}
    </div>
  )
})
