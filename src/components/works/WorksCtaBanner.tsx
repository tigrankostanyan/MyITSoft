import { memo } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'

interface WorksCtaBannerProps {
  eyebrow: string
  title: string
  description: string
  buttonLabel: string
}

export const WorksCtaBanner = memo(function WorksCtaBanner({
  eyebrow,
  title,
  description,
  buttonLabel,
}: WorksCtaBannerProps) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 50% 100%, rgba(37, 99, 235, 0.24) 0%, rgba(59, 158, 255, 0.07) 45%, transparent 75%)',
        }}
      />

      <div className="site-container relative z-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="font-display break-words text-2xl leading-[1.05] tracking-tight text-white uppercase min-[380px]:text-3xl sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-blue-100/72 sm:text-base">
              {description}
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex max-w-full shrink-0 items-center gap-2.5 rounded-full bg-white px-5 py-3.5 font-heading text-[11px] font-bold tracking-[0.1em] text-[#081024] uppercase shadow-[0_18px_48px_-10px_rgba(255,255,255,0.3)] transition-all duration-300 hover:bg-[#2563eb] hover:text-white min-[380px]:gap-3 min-[380px]:px-7 min-[380px]:py-4 min-[380px]:text-xs min-[380px]:tracking-[0.12em]"
          >
            <span>{buttonLabel}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#081024] text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#081024]">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
})
