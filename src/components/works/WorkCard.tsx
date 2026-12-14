import { memo, useMemo, useState } from 'react'
import { ArrowUpRight, Globe } from 'lucide-react'
import type { WorkProject } from '~/data/works'
import {
  deriveTitleFromUrl,
  extractDomain,
  getFaviconUrl,
  normalizeWebsiteUrl,
} from '~/lib/sitePreview'
import { SitePreviewImage } from './SitePreviewImage'

interface WorkCardProps {
  project: WorkProject
  categoryLabel: string
  visitSiteLabel: string
  quickPreviewLabel: string
  loadingLabel: string
  onQuickPreview: (project: WorkProject) => void
}

/**
 * Shared hidden SVG clipPath defining the rounded square card with a smooth
 * concave bottom-right cutout pocket for the circular action button.
 * Render once on the page so all cards reference `#work-card-cutout`.
 */
export function WorkCardClipDef() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none absolute h-0 w-0"
    >
      <defs>
        <clipPath id="work-card-cutout" clipPathUnits="objectBoundingBox">
          <path d="M 0.085,0 L 0.915,0 A 0.085,0.085 0 0 1 1,0.085 L 1,0.720 Q 1,0.785 0.935,0.785 L 0.860,0.785 Q 0.785,0.785 0.785,0.860 L 0.785,0.935 Q 0.785,1 0.720,1 L 0.085,1 A 0.085,0.085 0 0 1 0,0.915 L 0,0.085 A 0.085,0.085 0 0 1 0.085,0 Z" />
        </clipPath>
      </defs>
    </svg>
  )
}

/**
 * Minimal, full-bleed portfolio card with an inverted bottom-right corner cutout
 * and a nestled circular ↗ action button.
 */
export const WorkCard = memo(function WorkCard({
  project,
  categoryLabel,
  visitSiteLabel,
  quickPreviewLabel,
  loadingLabel,
  onQuickPreview,
}: WorkCardProps) {
  const [faviconError, setFaviconError] = useState(false)
  const accent = project.accent ?? '#38bdf8'

  const normalizedUrl = useMemo(() => normalizeWebsiteUrl(project.url), [project.url])
  const domain = useMemo(() => extractDomain(project.url), [project.url])
  const faviconUrl = useMemo(() => getFaviconUrl(project.url), [project.url])
  const displayTitle = useMemo(
    () => project.title?.trim() || deriveTitleFromUrl(project.url),
    [project.title, project.url],
  )

  return (
    <article className="group relative aspect-square w-full select-none">
      {/* Subtle ambient glow behind the card on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[34px] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-45"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accent}55 0%, transparent 72%)`,
        }}
      />

      {/* Clipped full-bleed website preview */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onQuickPreview(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onQuickPreview(project)
          }
        }}
        aria-label={`${quickPreviewLabel}: ${displayTitle}`}
        style={{
          clipPath: 'url(#work-card-cutout)',
          WebkitClipPath: 'url(#work-card-cutout)',
        }}
        className="relative h-full w-full cursor-pointer overflow-hidden bg-[#10182b] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 focus:outline-none"
      >
        <SitePreviewImage
          url={project.url}
          title={displayTitle}
          customImage={project.image}
          accent={accent}
          loadingLabel={loadingLabel}
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />

        {/* Soft bottom gradient only on hover so image stays pure at rest */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/85 via-[#050914]/20 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
        />

        {/* Minimal floating caption on hover (bottom-left, clear of bottom-right cutout) */}
        <div className="pointer-events-none absolute right-[24%] bottom-4 left-4 z-10 translate-y-2 opacity-0 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-5 sm:left-5">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-[#070d1c]/80 px-3 py-1.5 backdrop-blur-xl">
            {!faviconError ? (
              <img
                src={faviconUrl}
                alt=""
                width={14}
                height={14}
                onError={() => setFaviconError(true)}
                className="h-3.5 w-3.5 shrink-0 rounded-[3px] object-contain"
              />
            ) : (
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#38bdf8]" aria-hidden="true" />
            )}
            <span className="truncate font-heading text-xs font-semibold text-white">
              {displayTitle}
            </span>
            <span className="hidden text-white/30 sm:inline">·</span>
            <span className="hidden truncate font-mono-tech text-[10px] text-sky-200/75 sm:inline">
              {categoryLabel}
            </span>
          </div>
          <div className="mt-1.5 pl-2 font-mono-tech text-[10.5px] text-white/65">
            {domain}
          </div>
        </div>
      </div>

      {/* Circular ↗ action button nestled cleanly inside the concave bottom-right cutout */}
      <a
        href={normalizedUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${visitSiteLabel}: ${displayTitle}`}
        className="group/btn absolute right-0 bottom-0 z-20 flex h-[18.5%] w-[18.5%] items-center justify-center rounded-full border border-white/15 bg-[#121a2e] text-white shadow-[0_12px_30px_-6px_rgba(0,0,0,0.7)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 hover:scale-105 hover:border-[#38bdf8]/60 hover:bg-white hover:text-[#081024] hover:shadow-[0_14px_34px_-6px_rgba(56,189,248,0.45)]"
      >
        <ArrowUpRight
          className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 sm:h-6 sm:w-6"
          strokeWidth={2}
          aria-hidden="true"
        />
      </a>
    </article>
  )
})
