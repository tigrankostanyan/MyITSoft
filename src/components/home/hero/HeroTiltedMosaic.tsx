import { memo } from 'react'

interface ShowcaseTile {
  id: string
  image: string
  alt: string
  aspectClass: string
}

const COL_1: ShowcaseTile[] = [
  {
    id: 'eng',
    image: '/images/hero/showcase-engineering.jpg',
    alt: 'Engineering & Architecture Website',
    aspectClass: 'aspect-[4/4.2]',
  },
  {
    id: 'auto',
    image: '/images/hero/showcase-automation.jpg',
    alt: 'Business Automation Workflow',
    aspectClass: 'aspect-[4/3.4]',
  },
  {
    id: 'ecom',
    image: '/images/hero/showcase-ecommerce.jpg',
    alt: 'E-Commerce Storefront',
    aspectClass: 'aspect-[4/3.2]',
  },
]

const COL_2: ShowcaseTile[] = [
  {
    id: 'mob',
    image: '/images/hero/showcase-mobile.jpg',
    alt: 'Mobile Application UI',
    aspectClass: 'aspect-[3/4.8]',
  },
  {
    id: 'web',
    image: '/images/hero/showcase-web.jpg',
    alt: 'SaaS Web Platform',
    aspectClass: 'aspect-[4/3.3]',
  },
  {
    id: 'crm',
    image: '/images/hero/showcase-crm.jpg',
    alt: 'CRM & Analytics Dashboard',
    aspectClass: 'aspect-[4/4.4]',
  },
]

const COL_3: ShowcaseTile[] = [
  {
    id: 'ai',
    image: '/images/hero/showcase-ai.jpg',
    alt: 'AI Business Assistant',
    aspectClass: 'aspect-[3/4.5]',
  },
  {
    id: 'ecom2',
    image: '/images/hero/showcase-ecommerce.jpg',
    alt: 'Online Retail Store',
    aspectClass: 'aspect-[4/3.1]',
  },
  {
    id: 'eng2',
    image: '/images/hero/showcase-engineering.jpg',
    alt: 'Corporate Engineering Portal',
    aspectClass: 'aspect-[4/4.6]',
  },
]

function EditorialTile({ tile }: { tile: ShowcaseTile }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[22px] border border-white/15 bg-white/5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] ${tile.aspectClass}`}
    >
      <img
        src={tile.image}
        alt={tile.alt}
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover object-center"
      />
    </div>
  )
}

/**
 * Full-bleed opposite-tilt (+13deg) masonry mosaic with varied card heights
 * (taller mobile/AI portraits, compact store/web cards) and crisp alpha-masked edges.
 */
export const HeroTiltedMosaic = memo(function HeroTiltedMosaic() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-hidden lg:block"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 14%, black 32%, black 94%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 14%, black 32%, black 94%, transparent 100%)',
      }}
    >
      <div
        className="h-full w-full"
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)',
        }}
      >
        <div className="grid h-[155%] w-[112%] translate-x-[4%] -translate-y-[18%] rotate-[13deg] grid-cols-3 gap-4 xl:gap-5">
          <div className="overflow-hidden">
            <div className="animate-hero-col-up flex flex-col gap-4 xl:gap-5">
              {[...COL_1, ...COL_1].map((tile, i) => (
                <EditorialTile key={`c1-${tile.id}-${i}`} tile={tile} />
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-hero-col-down flex flex-col gap-4 xl:gap-5">
              {[...COL_2, ...COL_2].map((tile, i) => (
                <EditorialTile key={`c2-${tile.id}-${i}`} tile={tile} />
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="animate-hero-col-up flex flex-col gap-4 xl:gap-5">
              {[...COL_3, ...COL_3].map((tile, i) => (
                <EditorialTile key={`c3-${tile.id}-${i}`} tile={tile} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
