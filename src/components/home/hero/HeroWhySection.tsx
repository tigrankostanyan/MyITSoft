import { memo, useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Code2, Cpu, ShieldCheck } from 'lucide-react'
import { useInView } from '~/lib/useInView'
import { useTranslations } from '~/store/ui-store'

const CARD_PATH =
  'M 24,56 L 234,56 Q 256,56 256,34 L 256,24 Q 256,0 280,0 L 376,0 Q 400,0 400,24 L 400,256 Q 400,280 376,280 L 254,280 Q 232,280 232,302 L 232,316 Q 232,340 208,340 L 24,340 Q 0,340 0,316 L 0,80 Q 0,56 24,56 Z'

const PILLAR_STYLES = [
  {
    icon: Code2,
    gradFrom: '#101d3c',
    gradTo: '#0b1328',
    stroke: 'rgba(56, 189, 248, 0.28)',
    accent: '#38bdf8',
    orbBg: 'from-[#38bdf8] to-[#2563eb]',
    btnBg: 'from-[#2563eb] to-[#38bdf8]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(56,189,248,0.6)]',
    num: '01',
  },
  {
    icon: Cpu,
    gradFrom: '#17173d',
    gradTo: '#0c1126',
    stroke: 'rgba(129, 140, 248, 0.28)',
    accent: '#818cf8',
    orbBg: 'from-[#818cf8] to-[#4f46e5]',
    btnBg: 'from-[#4f46e5] to-[#818cf8]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(129,140,248,0.6)]',
    num: '02',
  },
  {
    icon: ShieldCheck,
    gradFrom: '#0d2236',
    gradTo: '#0a1224',
    stroke: 'rgba(34, 211, 238, 0.28)',
    accent: '#22d3ee',
    orbBg: 'from-[#22d3ee] to-[#0891b2]',
    btnBg: 'from-[#0891b2] to-[#22d3ee]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(34,211,238,0.6)]',
    num: '03',
  },
] as const

/**
 * 3-column sculpted notched cards with top-left recessed title tab and
 * bottom-right nestled CTA pill, tailored to MyITSoft's dark-luxury palette.
 */
export const HeroWhySection = memo(function HeroWhySection() {
  const { t, locale } = useTranslations()
  const { ref, inView } = useInView('-80px', false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (inView) setRevealed(true)
  }, [inView])

  const pillars = t.hero.features.slice(0, 3)

  const ctaLabel =
    locale === 'hy' ? 'Քննարկել' : locale === 'ru' ? 'Обсудить' : 'Start now'

  const footerLabel =
    locale === 'hy'
      ? 'Անհատական լուծում'
      : locale === 'ru'
        ? 'Под ключ · SLA'
        : 'Custom engineered'

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip border-t border-white/[0.06] bg-[#070b16] py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Section Header */}
        <div
          className={`mb-12 flex flex-col justify-between gap-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:mb-16 lg:flex-row lg:items-end ${
            revealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#38bdf8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]" />
              <span>{t.hero.whySubtitle}</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,4.35rem)] leading-[1.0] tracking-tight text-white uppercase">
              <span>{t.hero.whyTitlePrefix} </span>
              <span className="normal-case text-[#7c89a6]">MyITSoft.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-white/62 sm:text-base lg:text-right">
            {t.hero.whyTagline}
          </p>
        </div>

        {/* 3 Sculpted Notched Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-7">
          {pillars.map((item, idx) => {
            const style = PILLAR_STYLES[idx] ?? PILLAR_STYLES[0]
            const Icon = style.icon
            const codeParts = item.code.split('//')
            const tagLabel = (codeParts[1] ?? item.code).trim()
            const gradId = `why-notched-grad-${idx}`

            return (
              <div
                key={item.code}
                style={{ transitionDelay: `${120 + idx * 120}ms` }}
                className={`group relative min-h-[340px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${
                  revealed
                    ? 'translate-y-0 scale-100 opacity-100'
                    : 'translate-y-10 scale-[0.97] opacity-0'
                }`}
              >
                {/* Sculpted SVG Card Surface with Concave Top-Left & Bottom-Right Notches */}
                <svg
                  viewBox="0 0 400 340"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
                >
                  <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={style.gradFrom} />
                      <stop offset="100%" stopColor={style.gradTo} />
                    </linearGradient>
                  </defs>
                  <path
                    d={CARD_PATH}
                    fill={`url(#${gradId})`}
                    stroke={style.stroke}
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Subtle decorative geometric watermark inside right side of card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 bottom-20 h-28 w-28 rounded-3xl border border-white/[0.05] opacity-60 transition-transform duration-500 group-hover:rotate-6"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${style.accent}18, transparent 70%)`,
                  }}
                />

                {/* TOP-LEFT RECESSED NOTCH: Larger Category Name + Pill Number */}
                <div className="relative z-10 flex h-[54px] items-center justify-between pr-3">
                  <div className="flex max-w-[63%] items-center gap-3 pl-1">
                    <span className="truncate font-heading text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[26px]">
                      {tagLabel}
                    </span>
                    <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/[0.06] px-3.5 py-1 font-mono-tech text-xs font-bold text-white tabular-nums sm:text-sm">
                      {style.num}
                    </span>
                  </div>

                  {/* TOP-RIGHT RAISED TAB: Glowing Circular Medallion */}
                  <div className="mt-4 mr-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/[0.06] p-1.5 transition-transform duration-300 group-hover:scale-105">
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${style.orbBg} text-white ${style.glow}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* MAIN CARD BODY */}
                <div className="relative z-10 flex min-h-[288px] flex-col justify-between px-6 pt-5 pb-4 sm:px-7">
                  <div className="pr-2">
                    <h3 className="font-display text-lg leading-[1.12] tracking-tight text-white uppercase sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-relaxed text-white/68 sm:text-[13.5px]">
                      {item.description}
                    </p>
                  </div>

                  {/* BOTTOM ROW: Left Metric + Right Nestled Pill CTA */}
                  <div className="mt-6 flex items-end justify-between gap-2">
                    <div className="max-w-[50%] pb-1">
                      <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-white/45">
                        MyITSoft
                      </div>
                      <div
                        className="mt-0.5 truncate font-heading text-xs font-bold sm:text-sm"
                        style={{ color: style.accent }}
                      >
                        {footerLabel}
                      </div>
                    </div>

                    {/* BOTTOM-RIGHT CUTOUT POCKET: Full-fit Pill Button + Circular Arrow */}
                    <Link
                      to="/contact"
                      className="group/btn -mr-5 -mb-2.5 inline-flex items-center gap-2 sm:-mr-6"
                    >
                      <span
                        className={`inline-flex h-11 items-center rounded-full bg-gradient-to-r ${style.btnBg} px-6 font-heading text-[13px] font-bold tracking-wide text-white shadow-lg transition-all duration-300 group-hover/btn:brightness-110`}
                      >
                        {ctaLabel}
                      </span>
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${style.btnBg} text-white shadow-lg transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
})
