import { memo, useEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import {
  computeRunwayProgress,
  getCachedScrollY,
  getStableViewportHeight,
  getStableViewportWidth,
  measureElementBounds,
  smootherstep,
  smoothstep,
  subscribeLayoutChange,
} from '~/lib/scroll-math'
import { useTranslations } from '~/store/ui-store'
import { HandsOverlay } from './HandsOverlay'

interface HeroInteractiveFeatureProps {
  onJumpTo: (id: string) => void
}

/**
 * Scroll-choreographed parting human & robot hands curtain (tight 135vh desktop runway)
 * unveiling the "Freedom for your digital ideas" showcase with fixed widget layout.
 */
export const HeroInteractiveFeature = memo(function HeroInteractiveFeature({
  onJumpTo,
}: HeroInteractiveFeatureProps) {
  const { t, locale } = useTranslations()

  const runwayRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const handsOverlayRef = useRef<HTMLDivElement>(null)
  const sparkRef = useRef<HTMLDivElement>(null)
  const humanHandRef = useRef<HTMLDivElement>(null)
  const robotHandRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const applyProgress = (p: number) => {
      const isMobile = getStableViewportWidth() < 1024

      if (isMobile || prefersReduced) {
        if (handsOverlayRef.current) {
          handsOverlayRef.current.style.opacity = '0'
          handsOverlayRef.current.style.visibility = 'hidden'
        }
        if (contentRef.current) {
          contentRef.current.style.opacity = '1'
          contentRef.current.style.transform = 'none'
          contentRef.current.style.pointerEvents = 'auto'
        }
        return
      }

      const hp = smoothstep(0.0, 0.84, p)
      const handsRetract = hp * 0.35 + smootherstep(0, 1, hp) * 0.65
      const handsOpacity = 1 - smoothstep(0.68, 0.96, hp)
      const sparkOpacity = 1 - smoothstep(0.02, 0.36, hp)

      if (handsOverlayRef.current) {
        handsOverlayRef.current.style.opacity = handsOpacity.toFixed(3)
        handsOverlayRef.current.style.visibility =
          handsOpacity < 0.005 ? 'hidden' : 'visible'
      }
      if (sparkRef.current) {
        sparkRef.current.style.opacity = (sparkOpacity * 0.82).toFixed(3)
        sparkRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.85 + sparkOpacity * 0.4).toFixed(3)})`
      }
      if (humanHandRef.current) {
        humanHandRef.current.style.transform = `translate3d(${(-handsRetract * 114).toFixed(2)}%, ${(handsRetract * 3.5).toFixed(2)}%, 0) scale(${(1.02 - handsRetract * 0.08).toFixed(3)}) rotate(${(-handsRetract * 3.4).toFixed(2)}deg)`
      }
      if (robotHandRef.current) {
        robotHandRef.current.style.transform = `translate3d(${(handsRetract * 114).toFixed(2)}%, ${(handsRetract * 3.5).toFixed(2)}%, 0) scale(${(1.02 - handsRetract * 0.08).toFixed(3)}) rotate(${(handsRetract * 3.4).toFixed(2)}deg)`
      }

      const revealP = smootherstep(0.12, 0.82, p)
      const contentOpacity = 0.12 + revealP * 0.88
      const contentScale = 0.93 + revealP * 0.07
      const contentY = (1 - revealP) * 24

      if (contentRef.current) {
        contentRef.current.style.opacity = contentOpacity.toFixed(3)
        contentRef.current.style.transform = `translate3d(0, ${contentY.toFixed(1)}px, 0) scale(${contentScale.toFixed(4)})`
        contentRef.current.style.pointerEvents = revealP > 0.35 ? 'auto' : 'none'
      }
    }

    let rafId = 0
    let targetP = 0
    let smoothP = 0
    let bounds = { top: 0, height: 1 }

    const measure = () => {
      if (runwayRef.current) {
        bounds = measureElementBounds(runwayRef.current)
      }
    }

    const computeTarget = () => {
      const vh = getStableViewportHeight()
      return computeRunwayProgress(bounds, getCachedScrollY(), vh)
    }

    const tick = () => {
      rafId = 0
      targetP = computeTarget()
      const diff = targetP - smoothP
      if (Math.abs(diff) < 0.0008) {
        smoothP = targetP
        applyProgress(smoothP)
        return
      }
      smoothP += diff * 0.2
      applyProgress(smoothP)
      rafId = requestAnimationFrame(tick)
    }

    const wake = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    measure()
    smoothP = computeTarget()
    applyProgress(smoothP)

    const unsubLayout = subscribeLayoutChange(() => {
      measure()
      wake()
    })

    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      unsubLayout()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
    }
  }, [])

  const copy =
    locale === 'hy'
      ? {
          eyebrow: 'ՄԵՐ ՄԱՍԻՆ · MyITSoft',
          line1: 'Ձեր տեխնոլոգիական',
          line2: 'գործընկերը Երևանում',
          desc: '2020 թվականից MyITSoft-ը նախագծում և իրականացնում է բարձր արդյունավետությամբ վեբ հարթակներ, CRM/ERP ավտոմատացում և AI լուծումներ։ Աշխատում ենք ուղիղ մեր ներքին ինժեներական թիմով՝ հստակ պայմանագրով, թափանցիկ փուլերով և չափելի բիզնես արդյունքով։',
          secondary: 'Դիտել ծառայությունները',
          mini: [
            '2020-ից շուկայում · Երևան',
            '80+ հաջողված նախագիծ',
            '12 ամիս երաշխիք և 24/7 աջակցություն',
          ],
        }
      : locale === 'ru'
        ? {
            eyebrow: 'О НАС · MyITSoft',
            line1: 'Ваш технологический',
            line2: 'партнёр в Ереване',
            desc: 'С 2020 года MyITSoft проектирует и запускает быстрые веб-платформы, системы автоматизации CRM/ERP и AI-решения. Вы работаете напрямую с нашей внутренней командой инженеров — по договору, с прозрачными этапами и измеримым бизнес-результатом.',
            secondary: 'Смотреть услуги',
            mini: [
              'На рынке с 2020 · Ереван',
              '80+ реализованных систем',
              '12 месяцев гарантии и 24/7 поддержка',
            ],
          }
        : {
            eyebrow: 'ABOUT US · MyITSoft',
            line1: 'Your engineering',
            line2: 'partner in Armenia',
            desc: 'Since 2020, MyITSoft has been building high-performance web platforms, CRM/ERP business automation, and AI assistants in Yerevan. You work directly with our in-house engineering team — with clear milestones, transparent communication, and measurable ROI.',
            secondary: 'Explore services',
            mini: [
              'Established 2020 · Yerevan',
              '80+ delivered systems',
              '12-month warranty & 24/7 support',
            ],
          }

  return (
    <section
      id="shop"
      ref={runwayRef}
      className="relative overflow-x-clip border-t border-white/[0.06] bg-[#070b16] lg:h-[135vh]"
    >
      <div className="relative flex items-center py-24 sm:py-28 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:py-0">
        {/* Bottom gradient transition into the deep dark Solutions section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent to-[#050812]"
        />

        {/* Parting Human & Robot Hands Curtain (desktop scroll-driven) */}
        <div className="hidden lg:block">
          <HandsOverlay
            overlayRef={handsOverlayRef}
            sparkRef={sparkRef}
            humanRef={humanHandRef}
            robotRef={robotHandRef}
          />
        </div>

        {/* Main Section Unveiled Behind the Parting Hands */}
        <div
          ref={contentRef}
          className="site-container relative z-20 w-full will-change-[transform,opacity]"
        >
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* LEFT 6 COLS: Visual Showcase Frame + Floating Glass Widgets */}
            <div className="relative mx-auto w-full max-w-[520px] py-4 lg:col-span-6 lg:mx-0 lg:max-w-none">
              <div className="relative mx-4 sm:mx-8 lg:mr-8 lg:ml-6">
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-[30px] border border-white/15 bg-[#0a1122] shadow-[0_36px_100px_-24px_rgba(0,0,0,0.9)]">
                  <img
                    src="/images/hero/showcase-engineering.jpg"
                    alt="MyITSoft Engineering & Web Platform"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/80 via-[#050914]/15 to-[#050914]/25"
                  />

                  <div className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050a18]/80 px-3.5 py-1.5 font-mono-tech text-[10px] font-bold tracking-[0.16em] text-[#7dd3fc] backdrop-blur-xl">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00e5ff]" />
                    MyITSoft ENGINE
                  </div>
                </div>

                <Link
                  to="/works"
                  aria-label={t.navbar.works}
                  className="animate-hero-float absolute -top-5 -right-5 z-20 flex h-15 w-15 items-center justify-center rounded-full bg-gradient-to-br from-[#38bdf8] to-[#2563eb] text-white shadow-[0_16px_40px_-4px_rgba(56,189,248,0.75)] ring-4 ring-[#070b16] transition-transform duration-300 hover:scale-110"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </Link>

                <div className="animate-hero-float-delayed absolute top-20 -left-3 z-20 flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-[#0a1226]/92 p-2 shadow-2xl backdrop-blur-xl sm:top-24 sm:-left-6 sm:p-2.5">
                  {[Code2, Layers, Cpu, Sparkles].map((Icon, idx) => (
                    <span
                      key={idx}
                      className={`flex h-8 w-8 items-center justify-center rounded-xl sm:h-9 sm:w-9 ${
                        idx === 0
                          ? 'bg-[#38bdf8]/20 text-[#38bdf8]'
                          : 'bg-white/[0.04] text-white/60'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ))}
                </div>

                <div className="animate-hero-float absolute right-[-8px] bottom-20 z-20 flex flex-col gap-2.5 sm:right-[-24px]">
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0a1226]/94 px-4 py-3 shadow-2xl backdrop-blur-xl">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00e5ff]/15 text-[#00e5ff]">
                      <Bot className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">AI Assistant</div>
                      <div className="font-mono-tech text-[10px] text-emerald-400">
                        Lead qualified · 0.4s
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0a1226]/94 px-4 py-3 shadow-2xl backdrop-blur-xl">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-white">CRM Synced</div>
                      <div className="font-mono-tech text-[10px] text-sky-200/70">
                        Order #4821 Paid
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute right-4 bottom-4 left-4 z-20 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0a1226]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:right-auto sm:left-6 sm:w-[62%]">
                  <Zap className="h-4 w-4 shrink-0 text-[#00e5ff]" aria-hidden="true" />
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-[#2563eb] via-[#38bdf8] to-[#00e5ff]" />
                  </div>
                  <span className="font-mono-tech text-[10.5px] font-bold text-white/90">99%</span>
                </div>
              </div>
            </div>

            {/* RIGHT 6 COLS: Display Headline + CTA + 3 Mini Highlights */}
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#38bdf8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
                <span>{copy.eyebrow}</span>
              </div>

              <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.0] tracking-tight uppercase">
                <span className="block text-white">{copy.line1}</span>
                <span className="block text-[#7c89a6]">
                  {copy.line2}
                  <span className="text-[#00e5ff]">.</span>
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/68 sm:text-base">
                {copy.desc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-heading text-xs font-bold tracking-[0.1em] text-[#081024] uppercase shadow-[0_18px_48px_-10px_rgba(255,255,255,0.28)] transition-all duration-300 hover:bg-[#2563eb] hover:text-white"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#081024] text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#081024]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => onJumpTo('services')}
                  className="group inline-flex items-center gap-2.5 rounded-full px-2 py-2 text-xs font-bold tracking-wide text-white/80 uppercase transition hover:text-white cursor-pointer"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#38bdf8] transition group-hover:border-[#38bdf8]/55 group-hover:bg-[#38bdf8]/15">
                    <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <span>{copy.secondary}</span>
                </button>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/[0.09] pt-7 sm:grid-cols-3">
                {[Code2, Cpu, ShieldCheck].map((Icon, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] text-[#38bdf8]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium leading-snug text-white/75 sm:text-[13px]">
                      {copy.mini[idx]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
