import { memo, useEffect, useState } from 'react'

interface MyITSoftRobotCharacterProps {
  isTalking: boolean
  accent: string
}

type Emotion = 'happy' | 'explaining' | 'excited' | 'wink'

const TALK_EMOTIONS: Emotion[] = [
  'happy',
  'explaining',
  'excited',
  'explaining',
  'wink',
  'happy',
]

/**
 * True transparent 3D Pixar-style MyITSoft robot mascot with a REAL live animated
 * glowing cyan visor face (blinking, emotions, and lip-synced talking mouth).
 */
export const MyITSoftRobotCharacter = memo(function MyITSoftRobotCharacter({
  isTalking,
  accent,
}: MyITSoftRobotCharacterProps) {
  const [mouthFrame, setMouthFrame] = useState(0)
  const [emotionIdx, setEmotionIdx] = useState(0)
  const [blinking, setBlinking] = useState(false)

  // Fast lip-sync while speaking
  useEffect(() => {
    if (!isTalking) {
      setMouthFrame(0)
      return
    }
    const id = window.setInterval(() => {
      setMouthFrame((f) => (f + 1) % 4)
    }, 105)
    return () => window.clearInterval(id)
  }, [isTalking])

  // Emotion & subtle pose shifts synced to speech phrases
  useEffect(() => {
    if (!isTalking) {
      setEmotionIdx(0)
      return
    }
    const id = window.setInterval(() => {
      setEmotionIdx((e) => (e + 1) % TALK_EMOTIONS.length)
    }, 820)
    return () => window.clearInterval(id)
  }, [isTalking])

  // Natural idle blinking
  useEffect(() => {
    if (isTalking) {
      setBlinking(false)
      return
    }
    let timeoutId = 0
    const intervalId = window.setInterval(() => {
      setBlinking(true)
      timeoutId = window.setTimeout(() => setBlinking(false), 150)
    }, 3200)
    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [isTalking])

  const emotion: Emotion = isTalking
    ? TALK_EMOTIONS[emotionIdx] ?? 'happy'
    : 'happy'

  const tiltDeg = isTalking ? [-2.2, 1.8, -1.5, 2.2, -1.6, 1.2][emotionIdx] ?? 0 : 0
  const liftPx = isTalking ? (mouthFrame % 2 === 0 ? -3 : 1) : 0

  const mouthPaths = [
    // Warm smile
    'M 58 67 Q 80 82 102 67',
    // Open talking smile
    'M 60 68 Q 80 89 100 68 Q 80 73 60 68 Z',
    // Mid-open talking
    'M 64 69 Q 80 80 96 69',
    // Expressive wide talking
    'M 57 67 Q 80 93 103 67 Q 80 72 57 67 Z',
  ]

  return (
    <div className="relative z-10 flex items-center justify-center">
      {/* Reactive cyan aura behind robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[32%] left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[65px] transition-opacity duration-300"
        style={{
          opacity: isTalking ? 0.48 : 0.22,
          background: `radial-gradient(circle, ${accent}88 0%, rgba(37,99,235,0.28) 55%, transparent 80%)`,
        }}
      />

      {/* Exact 3:4 aspect ratio wrapper matching 864x1152 transparent PNG */}
      <div
        className={`relative aspect-[3/4] w-[280px] sm:w-[340px] lg:w-[375px] ${!isTalking ? 'animate-hero-float' : ''}`}
        style={{
          transform: isTalking
            ? `translate3d(0, ${liftPx}px, 0) rotate(${tiltDeg}deg)`
            : undefined,
          transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <img
          src="/images/faq-robot-mascot.png"
          alt="MyITSoft AI Assistant"
          draggable={false}
          loading="lazy"
          decoding="async"
          className="h-full w-full select-none object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.7)]"
        />

        {/* LIVE ANIMATED GLOWING CYAN EYES & MOUTH LOCKED TO VISOR */}
        <svg
          viewBox="0 0 160 100"
          aria-hidden="true"
          className="pointer-events-none absolute top-[24.2%] left-[37.6%] h-[12.2%] w-[26%] rotate-[3.5deg]"
        >
          <defs>
            <filter id="visorNeon" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#visorNeon)">
            {/* EYES */}
            {blinking ? (
              <>
                <line
                  x1="34"
                  y1="42"
                  x2="64"
                  y2="42"
                  stroke="#7dd3fc"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <line
                  x1="96"
                  y1="42"
                  x2="126"
                  y2="42"
                  stroke="#7dd3fc"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </>
            ) : emotion === 'happy' ? (
              <>
                <path
                  d="M 33 48 Q 49 24 65 48"
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 95 48 Q 111 24 127 48"
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
              </>
            ) : emotion === 'wink' ? (
              <>
                <path
                  d="M 33 48 Q 49 24 65 48"
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <circle cx="111" cy="40" r="12.5" fill="#7dd3fc" />
                <circle cx="107" cy="36" r="4" fill="#ffffff" />
              </>
            ) : emotion === 'excited' ? (
              <>
                <circle cx="49" cy="40" r="13.5" fill="#38bdf8" />
                <circle cx="45" cy="36" r="4.5" fill="#ffffff" />
                <circle cx="111" cy="40" r="13.5" fill="#38bdf8" />
                <circle cx="107" cy="36" r="4.5" fill="#ffffff" />
              </>
            ) : (
              /* Explaining */
              <>
                <rect x="38" y="27" width="22" height="27" rx="11" fill="#7dd3fc" />
                <circle cx="45" cy="34" r="4" fill="#ffffff" />
                <rect x="100" y="27" width="22" height="27" rx="11" fill="#7dd3fc" />
                <circle cx="107" cy="34" r="4" fill="#ffffff" />
              </>
            )}

            {/* ANIMATED TALKING MOUTH */}
            <path
              d={mouthPaths[mouthFrame]}
              fill={mouthFrame === 1 || mouthFrame === 3 ? '#7dd3fc' : 'none'}
              fillOpacity={mouthFrame === 1 || mouthFrame === 3 ? '0.92' : '0'}
              stroke="#7dd3fc"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  )
})
