import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useInView } from '~/lib/useInView'
import { MAPS_EMBED_URL, MAPS_URL } from './contactData'

interface ContactMapSectionProps {
  mapTitle: string
  address: string
  openInMapsLabel: string
}

/** Full-width natural-color OpenStreetMap section with frosted-glass office pin card. */
export const ContactMapSection = memo(function ContactMapSection({
  mapTitle,
  address,
  openInMapsLabel,
}: ContactMapSectionProps) {
  const { ref, inView } = useInView('300px', false)

  return (
    <section className="relative h-[380px] w-full border-t border-white/10 bg-[#070b16] sm:h-[440px]">
      <div ref={ref} className="h-full w-full">
        {inView && (
          <iframe
            title={mapTitle}
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050812]/25 via-transparent to-[#050812]/35" />

      <div className="absolute top-4 right-4 left-4 z-10 max-w-xs rounded-2xl border border-white/25 bg-[#081024]/65 p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl backdrop-saturate-150 sm:top-6 sm:right-auto sm:left-6">
        <div className="flex items-center gap-2.5 font-heading text-sm font-bold text-white">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#3b9eff] to-[#2563eb] shadow-[0_4px_12px_-2px_rgba(37,99,235,0.7)]">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
              <path d="M21.44 2.56a1 1 0 0 0-1.05-.21l-18 6.5a1 1 0 0 0-.05 1.86l7.32 3.13 3.13 7.32a1 1 0 0 0 .92.61h.04a1 1 0 0 0 .9-.66l6.5-18a1 1 0 0 0-.21-1.05Z" />
            </svg>
          </span>
          <span>MyITSoft</span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-white/85">{address}</p>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2.5 inline-flex items-center gap-1 font-heading text-xs font-semibold text-[#60a5fa] transition hover:text-white"
        >
          <span>{openInMapsLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
})
