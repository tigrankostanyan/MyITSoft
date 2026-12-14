import { memo, useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { clamp01 } from '~/lib/scroll-math'
import { useTranslations } from '~/store/ui-store'
import { ScrollRise } from './ScrollRise'
import { SERVICES } from './services/servicesData'

interface ServicesSectionProps {
  onJumpTo: (id: string) => void
}

const CARD_SURFACE =
  'bg-[#0a1124]/72 backdrop-blur-2xl backdrop-saturate-150'

function splitTwoLineTitle(title: string): [string, string] {
  const words = title.trim().split(/\s+/)
  if (words.length <= 1) return [title, '']
  return [words[0] ?? '', words.slice(1).join(' ')]
}

/**
 * Sticky stacking deck cards for Services (inspired by services.mp4).
 * Each card sticks cleanly while the next glides over it, subtly scaling the
 * underneath cards back for crisp 3D depth with zero dead scroll at the end.
 */
export const ServicesSection = memo(function ServicesSection({
  onJumpTo,
}: ServicesSectionProps) {
  const { t } = useTranslations()
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = 0

    const updateStackDepth = () => {
      rafId = 0
      const vh = window.innerHeight || 900
      const count = SERVICES.length

      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i]
        if (!card) continue

        // Accumulate depth push from every subsequent card that has risen up over card i
        let depth = 0
        for (let j = i + 1; j < count; j++) {
          const nextSlot = slotRefs.current[j]
          if (!nextSlot) continue
          const rect = nextSlot.getBoundingClientRect()
          const startY = vh * 0.92
          const endY = 120 + j * 18
          const p = clamp01((startY - rect.top) / Math.max(1, startY - endY))
          depth += p
        }

        const scale = Math.max(0.86, 1 - depth * 0.042)
        const brightness = Math.max(0.68, 1 - depth * 0.1)
        const blurPx = Math.min(4.5, depth * 1.8)
        card.style.transform = `scale(${scale.toFixed(4)})`
        card.style.filter =
          blurPx > 0.05
            ? `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`
            : `brightness(${brightness.toFixed(3)})`
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateStackDepth)
      }
    }

    updateStackDepth()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      id="services"
      className="relative border-t border-white/10 bg-[#050812] py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Clean Editorial Intro Header (services.mp4 00:00 style) */}
        <ScrollRise distance={52} fromScale={0.97}>
          <div className="mb-10 max-w-3xl sm:mb-12 lg:mb-14">
            <h2 className="font-display break-words text-[clamp(1.45rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.025em] text-white">
              {t.services.tagline}
            </h2>
          </div>
        </ScrollRise>

        {/* Sticky Stacking Deck */}
        <div className="relative space-y-6 sm:space-y-8 lg:space-y-10">
          {SERVICES.map((service, idx) => {
            const tr = t.services.items[idx]
            const localized = tr ? { ...service, ...tr } : service
            const [line1, line2] = splitTwoLineTitle(localized.title)
            const stickyTopPx = 92 + idx * 18

            return (
              <div
                key={service.id}
                ref={(el) => {
                  slotRefs.current[idx] = el
                }}
                style={{
                  top: `${stickyTopPx}px`,
                  zIndex: 10 + idx,
                }}
                className="sticky"
              >
                <article
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => onJumpTo('get-started')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onJumpTo('get-started')
                    }
                  }}
                  style={{ transformOrigin: 'center top' }}
                  className={`group relative flex min-h-[280px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border border-white/15 ${CARD_SURFACE} p-4 shadow-[0_-18px_50px_-14px_rgba(0,0,0,0.75),0_30px_80px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-300 hover:border-white/28 will-change-transform min-[380px]:min-h-[320px] min-[380px]:rounded-[26px] min-[380px]:p-6 sm:min-h-[380px] sm:rounded-[32px] sm:p-9 lg:min-h-[430px] lg:p-12`}
                >
                  {/* Top hairline specular rim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />

                  {/* Soft corner accent glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[90px] opacity-45 transition-opacity duration-500 group-hover:opacity-70"
                    style={{
                      background: `radial-gradient(circle, rgba(${service.accentRgb}, 0.55) 0%, transparent 70%)`,
                    }}
                  />

                  {/* Top Row: Two-line Display Headline + Large Index & Arrow */}
                  <div className="relative z-10 flex items-start justify-between gap-3 sm:gap-6">
                    <h3 className="min-w-0 font-display break-words text-[clamp(1.25rem,5vw,4.4rem)] leading-[1.04] tracking-[-0.025em]">
                      <span className="block text-white">{line1}</span>
                      {line2 && (
                        <span className="block text-[#8da2c7] transition-colors duration-300 group-hover:text-[#93c5fd]">
                          {line2}
                        </span>
                      )}
                    </h3>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                      <span
                        className="font-display text-xl leading-none tracking-[-0.04em] tabular-nums min-[380px]:text-2xl sm:text-4xl lg:text-5xl"
                        style={{ color: service.accent }}
                      >
                        {service.index}
                      </span>

                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/18 bg-white/[0.06] text-white transition-all duration-300 group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-[#081024] min-[380px]:h-11 min-[380px]:w-11 sm:h-13 sm:w-13"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
                      </span>
                    </div>
                  </div>

                  {/* Bottom Row: Capabilities Strip + Hairline + Subtitle/Description */}
                  <div className="relative z-10 mt-8 min-[380px]:mt-14 sm:mt-20">
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pb-4 text-[11px] font-semibold tracking-wide text-white/85 min-[380px]:gap-x-5 min-[380px]:pb-5 min-[380px]:text-xs sm:gap-x-7 sm:text-[13.5px]">
                      {localized.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="transition-colors duration-200 group-hover:text-white"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-white/14 pt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <p className="max-w-2xl font-mono-tech text-[11px] font-medium tracking-[0.14em] text-blue-200/70 uppercase sm:text-xs">
                        {localized.subtitle}
                      </p>

                      <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-[0.1em] text-[#3b9eff] uppercase">
                        <span>{t.services.ctaButton}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
})

export default ServicesSection
