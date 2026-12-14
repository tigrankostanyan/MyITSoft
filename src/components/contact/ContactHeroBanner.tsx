import { memo } from 'react'

interface ContactHeroBannerProps {
  title: string
  subtitle: string
}

/**
 * Obsidian dark-tech contact hero with top-center misty radial spotlight,
 * giant faded CONTACT watermark, and subtle left/right circuit-board traces.
 */
export const ContactHeroBanner = memo(function ContactHeroBanner({
  title,
  subtitle,
}: ContactHeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#050811] pt-32 pb-44 text-center sm:pt-36 sm:pb-52">
      {/* Top-center misty cyan-teal/blue spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 56% 72% at 50% 0%, rgba(45, 212, 191, 0.22) 0%, rgba(56, 189, 248, 0.14) 36%, rgba(15, 23, 42, 0.04) 68%, transparent 100%)',
        }}
      />

      {/* Minimalist glowing circuit traces (left & right edges) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      >
        <defs>
          <linearGradient id="traceLeftA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(224,242,254,0.65)" />
            <stop offset="55%" stopColor="rgba(56,189,248,0.28)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.12)" />
          </linearGradient>
          <linearGradient id="traceLeftB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(148,163,184,0.14)" />
            <stop offset="40%" stopColor="rgba(224,242,254,0.75)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.22)" />
          </linearGradient>
          <linearGradient id="traceRightA" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(148,163,184,0.16)" />
            <stop offset="55%" stopColor="rgba(224,242,254,0.72)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.2)" />
          </linearGradient>
        </defs>

        {/* Left upper diagonal trace */}
        <path
          d="M -10 18 L 106 146"
          fill="none"
          stroke="url(#traceLeftA)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="112" cy="153" r="6" fill="none" stroke="rgba(186,230,253,0.28)" strokeWidth="1.2" />

        {/* Left lower bent circuit trace */}
        <path
          d="M -10 112 L 82 222 Q 94 236 112 236 L 280 236"
          fill="none"
          stroke="url(#traceLeftB)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="288" cy="236" r="5.5" fill="none" stroke="rgba(186,230,253,0.28)" strokeWidth="1.2" />

        {/* Right upper bent circuit trace */}
        <path
          d="M 1450 282 L 1368 186 Q 1356 172 1338 172 L 1185 172"
          fill="none"
          stroke="url(#traceRightA)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="1177" cy="172" r="5.5" fill="none" stroke="rgba(186,230,253,0.28)" strokeWidth="1.2" />

        {/* Right lower bent circuit trace */}
        <path
          d="M 1450 374 L 1362 272 Q 1350 258 1332 258 L 1228 258"
          fill="none"
          stroke="url(#traceRightA)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="1220" cy="258" r="5.5" fill="none" stroke="rgba(186,230,253,0.22)" strokeWidth="1.2" />
      </svg>

      {/* Giant subtle CONTACT watermark fading smoothly downward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[46%] flex -translate-y-1/2 items-center justify-center select-none sm:top-[48%]"
      >
        <span
          className="font-display text-[clamp(4.5rem,17.5vw,16rem)] leading-none tracking-[0.04em] uppercase"
          style={{
            backgroundImage:
              'linear-gradient(180deg, rgba(226, 232, 240, 0.16) 0%, rgba(148, 163, 184, 0.08) 55%, rgba(15, 23, 42, 0) 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          CONTACT
        </span>
      </div>

      {/* Foreground Title & Subtitle */}
      <div className="site-container relative z-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#7dd3fc] backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2dd4bf]" />
          <span className="normal-case">MyITSoft</span> · CONTACT
        </div>
        <h1 className="font-display text-3xl tracking-tight text-white uppercase sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          {subtitle}
        </p>
      </div>
    </section>
  )
})
