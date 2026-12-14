import { memo, useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Flame, Sparkles, Zap } from 'lucide-react'
import { useInView } from '~/lib/useInView'
import { useTranslations } from '~/store/ui-store'

interface MarqueeCardItem {
  id: string
  image: string
  title: string
  tag: string
  accent: string
  badge: 'flame' | 'zap' | 'sparkles'
}

const ROW_TOP: MarqueeCardItem[] = [
  {
    id: 'm1',
    image: '/images/hero/showcase-engineering.jpg',
    title: 'Engineering & Web',
    tag: 'Corporate · UI/UX',
    accent: '#38bdf8',
    badge: 'flame',
  },
  {
    id: 'm2',
    image: '/images/hero/showcase-automation.jpg',
    title: 'Workflow Automation',
    tag: 'Nodes · APIs · CRM',
    accent: '#00e5ff',
    badge: 'zap',
  },
  {
    id: 'm3',
    image: '/images/hero/showcase-mobile.jpg',
    title: 'Mobile Applications',
    tag: 'iOS · Android',
    accent: '#818cf8',
    badge: 'sparkles',
  },
  {
    id: 'm4',
    image: '/images/hero/showcase-crm.jpg',
    title: 'CRM & ERP Systems',
    tag: 'Live Analytics',
    accent: '#38bdf8',
    badge: 'flame',
  },
  {
    id: 'm5',
    image: '/images/hero/showcase-ai.jpg',
    title: 'AI Sales Agents',
    tag: '24/7 Smart Bots',
    accent: '#22d3ee',
    badge: 'zap',
  },
]

const ROW_BOTTOM: MarqueeCardItem[] = [
  {
    id: 'm6',
    image: '/images/hero/showcase-ecommerce.jpg',
    title: 'E-Commerce Stores',
    tag: 'Payments · Cart',
    accent: '#38bdf8',
    badge: 'sparkles',
  },
  {
    id: 'm7',
    image: '/images/hero/showcase-web.jpg',
    title: 'SaaS Platforms',
    tag: 'Cloud · Fast UI',
    accent: '#818cf8',
    badge: 'flame',
  },
  {
    id: 'm8',
    image: '/images/hero/showcase-ai.jpg',
    title: 'Telegram & AI Bots',
    tag: 'Auto-Orders',
    accent: '#00e5ff',
    badge: 'zap',
  },
  {
    id: 'm9',
    image: '/images/hero/showcase-engineering.jpg',
    title: 'Bespoke Web Design',
    tag: 'Design Systems',
    accent: '#38bdf8',
    badge: 'sparkles',
  },
  {
    id: 'm10',
    image: '/images/hero/showcase-automation.jpg',
    title: 'Enterprise Pipelines',
    tag: '1C · Banking Sync',
    accent: '#22d3ee',
    badge: 'flame',
  },
]

function BadgeIcon({ type }: { type: MarqueeCardItem['badge'] }) {
  if (type === 'flame') return <Flame className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
  if (type === 'zap') return <Zap className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
  return <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
}

function MarqueeCard({ item }: { item: MarqueeCardItem }) {
  return (
    <Link
      to="/works"
      className="group relative flex h-[186px] w-[308px] shrink-0 flex-col justify-between overflow-hidden rounded-[22px] border border-white/14 bg-[#090f1f] p-4 shadow-[0_22px_54px_-18px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/45 sm:h-[206px] sm:w-[348px]"
    >
      <div className="pointer-events-none absolute inset-0">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#050914]/90 via-[#050914]/40 to-transparent" />
      </div>

      {/* Top row: floating badge + tag */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#050a18]/80 shadow-md backdrop-blur-md">
          <BadgeIcon type={item.badge} />
        </span>

        <span className="rounded-full border border-white/15 bg-[#050a18]/78 px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider text-sky-100/90 uppercase backdrop-blur-md">
          {item.tag}
        </span>
      </div>

      {/* Bottom row: bold display title + circular arrow */}
      <div className="relative z-10 flex items-end justify-between gap-2">
        <div className="font-display text-base tracking-tight text-white uppercase sm:text-lg">
          {item.title}
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#081024] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#38bdf8]">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

/**
 * Diagonally tilted dual opposite-direction infinite marquee (video 00:04–00:05)
 * showcasing bespoke dark-luxury UI, mobile app, and automation workflow visuals.
 */
export const HeroMarqueeShowcase = memo(function HeroMarqueeShowcase() {
  const { locale } = useTranslations()
  const { ref, inView } = useInView('-60px', false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (inView) setRevealed(true)
  }, [inView])

  const headline =
    locale === 'hy'
      ? { prefix: 'Ավելի քան 80+ թվային', highlight: 'լուծումներ բիզնեսի համար' }
      : locale === 'ru'
        ? { prefix: 'Более 80+ цифровых', highlight: 'решений для бизнеса' }
        : { prefix: 'Over 80+ digital', highlight: 'solutions built to scale' }

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#060a14] py-20 sm:py-28"
    >
      <div
        className={`site-container mb-12 text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mb-16 ${
          revealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <h2 className="mx-auto max-w-4xl font-display text-[clamp(2rem,5.2vw,4.6rem)] leading-[1.0] tracking-tight text-white uppercase">
          <span>{headline.prefix} </span>
          <span className="bg-gradient-to-r from-[#bae6fd] via-[#38bdf8] to-[#00e5ff] bg-clip-text text-transparent">
            {headline.highlight}
          </span>
        </h2>
      </div>

      {/* Diagonally tilted full-bleed dual opposite-direction marquee */}
      <div
        className={`marquee-track relative py-6 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          revealed ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >
        <div className="w-[108%] -translate-x-[4%] -rotate-[3.5deg] space-y-5">
          <div className="flex overflow-hidden">
            <div className="animate-hero-marquee-left flex gap-5 pr-5">
              {[...ROW_TOP, ...ROW_TOP].map((item, idx) => (
                <MarqueeCard key={`top-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden">
            <div className="animate-hero-marquee-right flex gap-5 pr-5">
              {[...ROW_BOTTOM, ...ROW_BOTTOM].map((item, idx) => (
                <MarqueeCard key={`bot-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
})
