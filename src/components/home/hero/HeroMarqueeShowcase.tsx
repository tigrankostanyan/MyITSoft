import { memo } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Flame, Sparkles, Zap } from 'lucide-react'
import { ScrollRise } from '~/components/home/ScrollRise'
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
    accent: '#3b9eff',
    badge: 'flame',
  },
  {
    id: 'm2',
    image: '/images/hero/showcase-automation.jpg',
    title: 'Workflow Automation',
    tag: 'Nodes · APIs · CRM',
    accent: '#3b9eff',
    badge: 'zap',
  },
  {
    id: 'm3',
    image: '/images/hero/showcase-mobile.jpg',
    title: 'Mobile Applications',
    tag: 'iOS · Android',
    accent: '#3b9eff',
    badge: 'sparkles',
  },
  {
    id: 'm4',
    image: '/images/hero/showcase-crm.jpg',
    title: 'CRM & ERP Systems',
    tag: 'Live Analytics',
    accent: '#3b9eff',
    badge: 'flame',
  },
  {
    id: 'm5',
    image: '/images/hero/showcase-ai.jpg',
    title: 'AI Sales Agents',
    tag: '24/7 Smart Bots',
    accent: '#3b9eff',
    badge: 'zap',
  },
]

const ROW_BOTTOM: MarqueeCardItem[] = [
  {
    id: 'm6',
    image: '/images/hero/showcase-ecommerce.jpg',
    title: 'E-Commerce Stores',
    tag: 'Payments · Cart',
    accent: '#3b9eff',
    badge: 'sparkles',
  },
  {
    id: 'm7',
    image: '/images/hero/showcase-web.jpg',
    title: 'SaaS Platforms',
    tag: 'Cloud · Fast UI',
    accent: '#3b9eff',
    badge: 'flame',
  },
  {
    id: 'm8',
    image: '/images/hero/showcase-ai.jpg',
    title: 'Telegram & AI Bots',
    tag: 'Auto-Orders',
    accent: '#3b9eff',
    badge: 'zap',
  },
  {
    id: 'm9',
    image: '/images/hero/showcase-engineering.jpg',
    title: 'Bespoke Web Design',
    tag: 'Design Systems',
    accent: '#3b9eff',
    badge: 'sparkles',
  },
  {
    id: 'm10',
    image: '/images/hero/showcase-automation.jpg',
    title: 'Enterprise Pipelines',
    tag: '1C · Banking Sync',
    accent: '#3b9eff',
    badge: 'flame',
  },
]

function BadgeIcon({ type }: { type: MarqueeCardItem['badge'] }) {
  if (type === 'flame') return <Flame className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
  if (type === 'zap') return <Zap className="h-3.5 w-3.5 text-[#3b9eff]" aria-hidden="true" />
  return <Sparkles className="h-3.5 w-3.5 text-[#3b9eff]" aria-hidden="true" />
}

function MarqueeCard({ item }: { item: MarqueeCardItem }) {
  return (
    <Link
      to="/works"
      className="group relative flex h-[168px] w-[240px] shrink-0 flex-col justify-between overflow-hidden rounded-[20px] border border-white/14 bg-[#090f1f] p-3.5 shadow-[0_22px_54px_-18px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3b9eff]/45 min-[380px]:h-[186px] min-[380px]:w-[308px] min-[380px]:rounded-[22px] min-[380px]:p-4 sm:h-[206px] sm:w-[348px]"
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

        <span className="rounded-full border border-white/15 bg-[#050a18]/78 px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-wider text-blue-100/90 uppercase backdrop-blur-md">
          {item.tag}
        </span>
      </div>

      {/* Bottom row: bold display title + circular arrow */}
      <div className="relative z-10 flex items-end justify-between gap-2">
        <div className="font-display text-base tracking-tight text-white uppercase sm:text-lg">
          {item.title}
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#081024] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#2563eb] group-hover:text-white">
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

  const headline =
    locale === 'hy'
      ? { prefix: 'Ավելի քան 80+ թվային', highlight: 'լուծումներ բիզնեսի համար' }
      : locale === 'ru'
        ? { prefix: 'Более 80+ цифровых', highlight: 'решений для бизнеса' }
        : { prefix: 'Over 80+ digital', highlight: 'solutions built to scale' }

  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-[#060a14] py-20 sm:py-28">
      <ScrollRise distance={52} fromScale={0.97}>
        <div className="site-container mb-12 text-center sm:mb-16">
          <h2 className="mx-auto max-w-4xl font-display break-words text-[clamp(1.5rem,5.4vw,4.6rem)] leading-[1.0] tracking-tight text-white uppercase">
            <span>{headline.prefix} </span>
            <span className="text-[#3b9eff]">
              {headline.highlight}
            </span>
          </h2>
        </div>
      </ScrollRise>

      {/* Diagonally tilted full-bleed dual opposite-direction marquee */}
      <ScrollRise distance={68} fromScale={0.96} staggerIndex={1}>
        <div
          className="marquee-track relative py-6"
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
      </ScrollRise>
    </section>
  )
})
