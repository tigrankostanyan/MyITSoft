import { memo } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Code2, Cpu, ShieldCheck } from 'lucide-react'
import { ScrollRise } from '~/components/home/ScrollRise'
import { useTranslations } from '~/store/ui-store'

const CARD_PATH =
  'M 24,56 L 234,56 Q 256,56 256,34 L 256,24 Q 256,0 280,0 L 376,0 Q 400,0 400,24 L 400,256 Q 400,280 376,280 L 254,280 Q 232,280 232,302 L 232,316 Q 232,340 208,340 L 24,340 Q 0,340 0,316 L 0,80 Q 0,56 24,56 Z'

const PILLAR_STYLES = [
  {
    icon: Code2,
    gradFrom: '#101d3c',
    gradTo: '#0b1328',
    stroke: 'rgba(59,158,255, 0.28)',
    accent: '#3b9eff',
    orbBg: 'from-[#3b9eff] to-[#2563eb]',
    btnBg: 'from-[#2563eb] to-[#3b9eff]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(59,158,255,0.6)]',
    num: '01',
  },
  {
    icon: Cpu,
    gradFrom: '#0f1d3e',
    gradTo: '#0a1226',
    stroke: 'rgba(59,158,255, 0.28)',
    accent: '#3b9eff',
    orbBg: 'from-[#3b9eff] to-[#1d4ed8]',
    btnBg: 'from-[#1d4ed8] to-[#3b9eff]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(59,158,255,0.6)]',
    num: '02',
  },
  {
    icon: ShieldCheck,
    gradFrom: '#0d2236',
    gradTo: '#0a1224',
    stroke: 'rgba(59,158,255, 0.28)',
    accent: '#3b9eff',
    orbBg: 'from-[#3b9eff] to-[#1d4ed8]',
    btnBg: 'from-[#1d4ed8] to-[#3b9eff]',
    glow: 'shadow-[0_10px_30px_-6px_rgba(59,158,255,0.6)]',
    num: '03',
  },
] as const

/**
 * 3-column sculpted notched cards with top-left recessed title tab and
 * bottom-right nestled CTA pill, tailored to MyITSoft's dark-luxury palette.
 */
export const HeroWhySection = memo(function HeroWhySection() {
  const { t, locale } = useTranslations()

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
      className="relative overflow-x-clip border-t border-white/[0.06] bg-[#070b16] py-20 sm:py-28 lg:py-32"
    >
      <div className="site-container">
        {/* Section Header */}
        <ScrollRise distance={50} fromScale={0.98}>
          <div className="mb-12 flex flex-col justify-between gap-4 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display break-words text-[clamp(1.6rem,5.4vw,4.35rem)] leading-[1.0] tracking-tight text-white uppercase">
                <span>{t.hero.whyTitlePrefix} </span>
                <span className="normal-case text-[#7c89a6]">MyITSoft.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-white/62 sm:text-base lg:text-right">
              {t.hero.whyTagline}
            </p>
          </div>
        </ScrollRise>

        {/* 3 Sculpted Notched Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-7">
          {pillars.map((item, idx) => {
            const style = PILLAR_STYLES[idx] ?? PILLAR_STYLES[0]
            const Icon = style.icon
            const codeParts = item.code.split('//')
            const tagLabel = (codeParts[1] ?? item.code).trim()
            const gradId = `why-notched-grad-${idx}`

            return (
              <ScrollRise
                key={item.code}
                distance={76}
                fromScale={0.94}
                staggerIndex={idx}
              >
                <div className="group relative min-h-[340px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5">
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
                <div className="relative z-10 flex h-[54px] items-center justify-between pr-2 min-[380px]:pr-3">
                  <div className="flex max-w-[62%] min-w-0 items-center gap-1.5 pl-0.5 min-[380px]:max-w-[63%] min-[380px]:gap-3 min-[380px]:pl-1">
                    <span className="truncate font-heading text-base font-extrabold tracking-tight text-white min-[380px]:text-xl sm:text-2xl lg:text-[26px]">
                      {tagLabel}
                    </span>
                    <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[10px] font-bold text-white tabular-nums min-[380px]:px-3.5 min-[380px]:py-1 min-[380px]:text-xs sm:text-sm">
                      {style.num}
                    </span>
                  </div>

                  {/* TOP-RIGHT RAISED TAB: Glowing Circular Medallion */}
                  <div className="mt-3 mr-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] p-1.5 transition-transform duration-300 group-hover:scale-105 min-[380px]:mt-4 min-[380px]:mr-2 min-[380px]:h-12 min-[380px]:w-12">
                    <div
                      className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${style.orbBg} text-white ${style.glow}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                {/* MAIN CARD BODY */}
                <div className="relative z-10 flex min-h-[288px] flex-col justify-between px-4 pt-4 pb-3 min-[380px]:px-6 min-[380px]:pt-5 min-[380px]:pb-4 sm:px-7">
                  <div className="pr-1 min-[380px]:pr-2">
                    <h3 className="font-display break-words text-base leading-[1.12] tracking-tight text-white uppercase min-[380px]:text-lg sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-white/68 min-[380px]:mt-3 sm:text-[13.5px]">
                      {item.description}
                    </p>
                  </div>

                  {/* BOTTOM ROW: Left Metric + Right Nestled Pill CTA */}
                  <div className="mt-6 flex items-end justify-between gap-2">
                    <div className="min-w-0 max-w-[44%] pb-1 min-[380px]:max-w-[50%]">
                      <div className="font-mono-tech text-[9.5px] tracking-[0.14em] text-white/45">
                        MyITSoft
                      </div>
                      <div
                        className="mt-0.5 truncate font-heading text-[11px] font-bold min-[380px]:text-xs sm:text-sm"
                        style={{ color: style.accent }}
                      >
                        {footerLabel}
                      </div>
                    </div>

                    {/* BOTTOM-RIGHT CUTOUT POCKET: Full-fit Pill Button + Circular Arrow */}
                    <Link
                      to="/contact"
                      className="group/btn -mr-2.5 -mb-1.5 inline-flex shrink-0 items-center gap-1.5 min-[380px]:-mr-5 min-[380px]:-mb-2.5 min-[380px]:gap-2 sm:-mr-6"
                    >
                      <span
                        className={`inline-flex h-9 items-center rounded-full bg-gradient-to-r ${style.btnBg} px-3.5 font-heading text-[11px] font-bold tracking-wide text-white shadow-lg transition-all duration-300 group-hover/btn:brightness-110 min-[380px]:h-11 min-[380px]:px-6 min-[380px]:text-[13px]`}
                      >
                        {ctaLabel}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${style.btnBg} text-white shadow-lg transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 min-[380px]:h-11 min-[380px]:w-11`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </div>
                </div>
              </ScrollRise>
            )
          })}
        </div>
      </div>
    </section>
  )
})
