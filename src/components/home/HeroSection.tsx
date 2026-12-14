import { memo, useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Briefcase, Layers, Users } from 'lucide-react'
import { useTranslations } from '~/store/ui-store'
import { HeroTiltedMosaic } from './hero/HeroTiltedMosaic'
import { HeroWhySection } from './hero/HeroWhySection'
import { HeroMarqueeShowcase } from './hero/HeroMarqueeShowcase'
import { HeroInteractiveFeature } from './hero/HeroInteractiveFeature'

interface HeroSectionProps {
  heroTrackRef: React.RefObject<HTMLDivElement | null>
  scrollProgressRef: React.MutableRefObject<number>
  heroLogoRefs: React.MutableRefObject<(HTMLDivElement | null)[]>
  heroDarkenRef: React.RefObject<HTMLDivElement | null>
  heroContentRef: React.RefObject<HTMLDivElement | null>
  onJumpTo: (id: string) => void
  onHeroReady?: () => void
  onOpenInspector?: (id: string) => void
}

/**
 * Video-inspired kinetic hero + glowing pillars + tilted dual marquee + interactive showcase,
 * using MyITSoft's bold Archivo Black display typography and full 1600px site-container alignment.
 */
export const HeroSection = memo(function HeroSection({
  heroTrackRef,
  onJumpTo,
  onHeroReady,
}: HeroSectionProps) {
  const { t, locale } = useTranslations()

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      onHeroReady?.()
    })
    return () => cancelAnimationFrame(raf)
  }, [onHeroReady])

  const stripCopy =
    locale === 'hy'
      ? {
          statLabel: 'Իրականացված համակարգեր',
          statValue: '80+',
          action1Title: 'Ընտրել լուծումը հիմա',
          action1Sub: 'Վեբ · CRM/ERP · AI Բոտեր',
          action2Title: 'Դիտել մեր աշխատանքները',
          action2Sub: 'Իրական նախագծեր և կայքեր',
        }
      : locale === 'ru'
        ? {
            statLabel: 'Реализованных систем',
            statValue: '80+',
            action1Title: 'Подобрать решение',
            action1Sub: 'Веб · CRM/ERP · AI-боты',
            action2Title: 'Смотреть наши работы',
            action2Sub: 'Реальные проекты и сайты',
          }
        : {
            statLabel: 'Delivered systems',
            statValue: '80+',
            action1Title: 'Build your platform',
            action1Sub: 'Web · CRM/ERP · AI Agents',
            action2Title: 'Explore our works',
            action2Sub: 'Live websites & case studies',
          }

  return (
    <div ref={heroTrackRef} id="hero" className="relative overflow-x-clip bg-[#070b16]">
      {/* FOLD 1 (00:00–00:01): Split Kinetic Hero + Full-Bleed Opposite-Tilt Mosaic */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12">
        {/* Ambient radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 55% at 18% 28%, rgba(37, 99, 235, 0.22) 0%, rgba(0, 229, 255, 0.06) 45%, transparent 72%)',
          }}
        />

        {/* Full-bleed right-side opposite-tilt mosaic with seamless dissolves */}
        <HeroTiltedMosaic />

        <div className="site-container relative z-20 flex flex-1 items-center py-8 lg:py-12">
          <div className="max-w-2xl xl:max-w-3xl">
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
              <span className="truncate font-mono-tech text-[10px] font-bold tracking-[0.16em] text-[#bae6fd] uppercase">
                {t.hero.pill}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,5.4vw,4.9rem)] leading-[0.98] tracking-[-0.02em] text-white uppercase">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#bae6fd] via-[#38bdf8] to-[#00e5ff] bg-clip-text pb-[0.06em] text-transparent">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-10">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-heading text-xs font-bold tracking-[0.1em] text-[#081024] uppercase shadow-[0_18px_48px_-10px_rgba(255,255,255,0.3)] transition-all duration-300 hover:bg-[#2563eb] hover:text-white"
              >
                <span>{t.hero.ctaPrimary}</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#081024] text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#081024]">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => onJumpTo('shop')}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#0b1328]/70 px-6 py-4 font-heading text-xs font-bold tracking-[0.08em] text-white/90 uppercase backdrop-blur-md transition hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/15 hover:text-white cursor-pointer"
              >
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Metric & Quick-Action Strip aligned cleanly to full site-container */}
        <div className="site-container relative z-20 mt-6">
          <div className="grid grid-cols-1 gap-4 border-t border-white/[0.09] pt-6 sm:grid-cols-3 sm:gap-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#38bdf8]">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] text-white/50 uppercase">
                  {stripCopy.statLabel}
                </div>
                <div className="font-display text-2xl tracking-tight text-white tabular-nums">
                  {stripCopy.statValue}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onJumpTo('shop')}
              className="group flex items-center gap-4 rounded-2xl p-1.5 text-left transition hover:bg-white/[0.04] cursor-pointer"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#38bdf8]/12 text-[#38bdf8] transition group-hover:scale-105">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-heading text-base font-bold text-white transition group-hover:text-[#7dd3fc]">
                  {stripCopy.action1Title}
                </div>
                <div className="text-xs text-white/55">{stripCopy.action1Sub}</div>
              </div>
            </button>

            <Link
              to="/works"
              className="group flex items-center gap-4 rounded-2xl p-1.5 text-left transition hover:bg-white/[0.04]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#818cf8]/25 bg-[#818cf8]/12 text-[#818cf8] transition group-hover:scale-105">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="font-heading text-base font-bold text-white transition group-hover:text-[#a5b4fc]">
                  {stripCopy.action2Title}
                </div>
                <div className="text-xs text-white/55">{stripCopy.action2Sub}</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FOLD 2 (00:02–00:03): 3-Column Glowing Circular Icon Medallions with Scroll Reveal */}
      <HeroWhySection />

      {/* FOLD 3 (00:04–00:05): Diagonally Tilted Dual Opposite-Direction Marquee */}
      <HeroMarqueeShowcase />

      {/* FOLD 4 (00:06–00:07): Asymmetric Interactive Feature Showcase -> flows into Solutions Hands */}
      <HeroInteractiveFeature onJumpTo={onJumpTo} />
    </div>
  )
})
