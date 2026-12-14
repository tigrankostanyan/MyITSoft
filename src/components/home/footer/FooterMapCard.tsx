import { memo } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { MAPS_EMBED_URL, MAPS_URL } from '~/components/contact/contactData'
import { useInView } from '~/lib/useInView'

interface FooterMapCardProps {
  mapTitle: string
  addressShort: string
}

function NavigationBadgeIcon() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-b from-[#3b9eff] to-[#2563eb] shadow-[0_4px_12px_-2px_rgba(37,99,235,0.7)]">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-white" aria-hidden="true">
        <path d="M21.44 2.56a1 1 0 0 0-1.05-.21l-18 6.5a1 1 0 0 0-.05 1.86l7.32 3.13 3.13 7.32a1 1 0 0 0 .92.61h.04a1 1 0 0 0 .9-.66l6.5-18a1 1 0 0 0-.21-1.05Z" />
      </svg>
    </span>
  )
}

/** Full-color OpenStreetMap card with frosted-glass navigation pill for the footer grid. */
export const FooterMapCard = memo(function FooterMapCard({
  mapTitle,
  addressShort,
}: FooterMapCardProps) {
  const { ref, inView } = useInView('300px', false)

  return (
    <div className="lg:col-span-4">
      <div
        ref={ref}
        className="group relative h-[196px] overflow-hidden rounded-2xl border border-white/15 bg-[#0b1020] shadow-xl shadow-black/40"
      >
        {inView && (
          <iframe
            title={mapTitle}
            src={MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 transition duration-500"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050812]/40 via-transparent to-transparent" />
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between gap-2.5 rounded-xl border border-white/25 bg-[#081024]/65 px-2.5 py-2 text-white shadow-[0_12px_30px_-6px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:border-[#3b9eff]/70 hover:bg-[#081024]/78"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <NavigationBadgeIcon />
            <span className="truncate font-heading text-xs font-semibold tracking-tight text-white">
              {addressShort}
            </span>
          </span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/90 transition group-hover:bg-[#2563eb] group-hover:text-white">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  )
})
