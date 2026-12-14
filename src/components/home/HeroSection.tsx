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
              'radial-gradient(ellipse 62% 55% at 18% 28%, rgba(37, 99, 235, 0.22) 0%, rgba(59, 158, 255, 0.06) 45%, transparent 72%)',
          }}
        />

        {/* Full-bleed right-side opposite-tilt mosaic with seamless dissolves */}
        <HeroTiltedMosaic />

        <div className="site-container relative z-20 flex flex-1 items-center py-8 lg:py-12">
          <div className="max-w-2xl xl:max-w-3xl">
            <h1 className="font-display break-words text-[clamp(1.6rem,6vw,4.9rem)] leading-[0.98] tracking-[-0.02em] text-white uppercase">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="mt-1 block pb-[0.06em] text-[#3b9eff]">
                {t.hero.titleLine2}
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-3.5">
              <Link
                to="/contact"
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-white px-5 py-3.5 font-heading text-[11px] font-bold tracking-[0.08em] text-[#081024] uppercase shadow-[0_18px_48px_-10px_rgba(255,255,255,0.3)] transition-all duration-300 hover:bg-[#2563eb] hover:text-white min-[380px]:gap-3 min-[380px]:px-7 min-[380px]:py-4 min-[380px]:text-xs min-[380px]:tracking-[0.1em]"
              >
                <span>{t.hero.ctaPrimary}</span>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#081024] text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#081024]">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>

              <button
                type="button"
                onClick={() => onJumpTo('shop')}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/18 bg-[#0b1328]/70 px-5 py-3.5 font-heading text-[11px] font-bold tracking-[0.08em] text-white/90 uppercase backdrop-blur-md transition hover:border-[#3b9eff]/60 hover:bg-[#3b9eff]/15 hover:text-white min-[380px]:px-6 min-[380px]:py-4 min-[380px]:text-xs cursor-pointer"
              >
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Smooth dark scrim behind the bottom bar so bright mosaic tiles never wash out text */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-[#070b16] via-[#070b16]/82 to-transparent"
        />

        {/* Bottom 3-Column Metric & Quick-Action Strip aligned cleanly to full site-container */}
        <div className="site-container relative z-20 mt-6">
          <div className="grid grid-cols-1 gap-3.5 rounded-2xl border border-white/12 bg-[#070b16]/82 p-3.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:grid-cols-3 sm:gap-6 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-3.5 p-1.5 sm:gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#3b9eff] sm:h-12 sm:w-12">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="truncate font-mono-tech text-[10px] tracking-[0.12em] text-white/60 uppercase sm:tracking-[0.14em]">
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
              className="group flex min-w-0 items-center gap-3.5 rounded-xl p-1.5 text-left transition hover:bg-white/[0.06] sm:gap-4 cursor-pointer"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3b9eff]/30 bg-[#3b9eff]/15 text-[#3b9eff] transition group-hover:scale-105 sm:h-12 sm:w-12">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="truncate font-heading text-sm font-bold text-white transition group-hover:text-[#60a5fa] min-[380px]:text-base">
                  {stripCopy.action1Title}
                </div>
                <div className="truncate text-xs text-white/65">{stripCopy.action1Sub}</div>
              </div>
            </button>

            <Link
              to="/works"
              className="group flex min-w-0 items-center gap-3.5 rounded-xl p-1.5 text-left transition hover:bg-white/[0.06] sm:gap-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3b9eff]/30 bg-[#3b9eff]/15 text-[#3b9eff] transition group-hover:scale-105 sm:h-12 sm:w-12">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="truncate font-heading text-sm font-bold text-white transition group-hover:text-[#60a5fa] min-[380px]:text-base">
                  {stripCopy.action2Title}
                </div>
                <div className="truncate text-xs text-white/65">{stripCopy.action2Sub}</div>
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
