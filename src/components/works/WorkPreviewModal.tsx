import { memo, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  X,
} from 'lucide-react'
import type { WorkProject } from '~/data/works'
import type { Locale } from '~/i18n/types'
import {
  deriveTitleFromUrl,
  extractDomain,
  getFaviconUrl,
  normalizeWebsiteUrl,
} from '~/lib/sitePreview'
import { SitePreviewImage } from './SitePreviewImage'

interface WorkPreviewModalProps {
  project: WorkProject | null
  hasNavigation?: boolean
  onPrev?: () => void
  onNext?: () => void
  locale: Locale
  categoryLabel: string
  visitSiteLabel: string
  closeLabel: string
  loadingLabel: string
  onClose: () => void
}

export const WorkPreviewModal = memo(function WorkPreviewModal({
  project,
  hasNavigation = false,
  onPrev,
  onNext,
  locale,
  categoryLabel,
  visitSiteLabel,
  closeLabel,
  loadingLabel,
  onClose,
}: WorkPreviewModalProps) {
  const [faviconError, setFaviconError] = useState(false)

  useEffect(() => {
    setFaviconError(false)
  }, [project?.url])

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft' && hasNavigation) onPrev?.()
      else if (e.key === 'ArrowRight' && hasNavigation) onNext?.()
    }
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, hasNavigation, onPrev, onNext, onClose])

  const normalizedUrl = useMemo(
    () => (project ? normalizeWebsiteUrl(project.url) : ''),
    [project],
  )
  const domain = useMemo(() => (project ? extractDomain(project.url) : ''), [project])
  const faviconUrl = useMemo(() => (project ? getFaviconUrl(project.url) : ''), [project])
  const displayTitle = useMemo(
    () => (project ? project.title?.trim() || deriveTitleFromUrl(project.url) : ''),
    [project],
  )

  if (!project || typeof document === 'undefined') return null

  const accent = project.accent ?? '#3b9eff'
  const displayDesc =
    project.description?.[locale] ??
    project.description?.en ??
    project.description?.hy ??
    project.description?.ru ??
    ''

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden p-3 sm:p-6"
    >
      {/* Translucent blurred backdrop so the 3D works behind remain softly visible */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#030610]/45 backdrop-blur-md"
      />

      {/* Fixed-fit modal with ZERO internal scrollbars */}
      <div className="relative z-10 flex h-[86vh] max-h-[820px] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/18 bg-[#060b17]/95 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.92)] backdrop-blur-xl">
        {/* Top ambient accent hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 z-20 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          }}
        />

        {/* Compact Top Bar */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#080f20]/90 px-4 py-3 sm:px-6">
          <a
            href={normalizedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/85 transition hover:border-white/30 hover:text-white"
          >
            {!faviconError ? (
              <img
                src={faviconUrl}
                alt=""
                width={15}
                height={15}
                onError={() => setFaviconError(true)}
                className="h-3.5 w-3.5 shrink-0 rounded-[3px] object-contain"
              />
            ) : (
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#3b9eff]" aria-hidden="true" />
            )}
            <span className="truncate font-mono-tech text-[11px]">{domain}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" />
          </a>

          <div className="flex items-center gap-1.5">
            {hasNavigation && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/75 transition hover:border-white/30 hover:bg-white hover:text-[#050914] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Flexible Main Preview Viewport */}
        <a
          href={normalizedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block min-h-0 flex-1 overflow-hidden border-b border-white/[0.08] bg-[#040710]"
        >
          <SitePreviewImage
            url={project.url}
            title={displayTitle}
            customImage={project.image}
            accent={accent}
            size="modal"
            loadingLabel={loadingLabel}
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.015]"
          />
        </a>

        {/* Compact Footer Strip */}
        <div className="flex shrink-0 flex-col justify-between gap-4 px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase"
                style={{ color: accent }}
              >
                {categoryLabel}
              </span>
              {project.year && (
                <>
                  <span className="text-white/25">·</span>
                  <span className="font-mono-tech text-[11px] text-white/50 tabular-nums">
                    {project.year}
                  </span>
                </>
              )}
            </div>
            <h3 className="mt-1 truncate font-display text-xl tracking-tight text-white sm:text-2xl">
              {displayTitle}
            </h3>
            {displayDesc && (
              <p className="mt-1 line-clamp-2 max-w-2xl text-xs leading-relaxed text-blue-100/72 sm:text-[13px]">
                {displayDesc}
              </p>
            )}
          </div>

          <a
            href={normalizedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-heading text-xs font-bold tracking-[0.08em] text-[#050914] uppercase shadow-[0_14px_40px_-8px_rgba(255,255,255,0.3)] transition hover:bg-[#2563eb] hover:text-white"
          >
            <span>{visitSiteLabel}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
})
