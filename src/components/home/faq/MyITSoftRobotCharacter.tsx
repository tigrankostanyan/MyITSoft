import { memo, useEffect, useRef, useState } from 'react'

interface MyITSoftRobotCharacterProps {
  isTalking: boolean
  accent: string
}

type Emotion = 'happy' | 'explaining' | 'excited' | 'wink'

const TALK_EMOTIONS: Emotion[] = [
  'explaining',
  'happy',
  'explaining',
  'excited',
  'explaining',
  'wink',
  'happy',
]

// Complementary hierarchical clip-paths tailored to faq-robot-mascot.png (864x1152)
const LEGS_CLIP = 'polygon(0% 67.2%, 100% 67.2%, 100% 100%, 0% 100%)'
const TORSO_CLIP =
  'polygon(28% 40.8%, 74% 40.8%, 74% 51.5%, 64.5% 56.5%, 65% 68%, 35% 68%, 34.5% 57%, 30.5% 46%)'
const LEFT_ARM_CLIP = 'polygon(0% 34%, 31.2% 45.2%, 35.2% 57.8%, 0% 62%)'
const RIGHT_ARM_CLIP = 'polygon(63.8% 56.2%, 73.5% 50.5%, 100% 50.5%, 100% 74%, 63.8% 74%)'
const HEAD_CLIP = 'polygon(24% 0%, 84% 0%, 84% 41.6%, 24% 41.6%)'

const MOUTH_PATHS = [
  // 0: Warm relaxed smile
  'M 58 67 Q 80 82 102 67',
  // 1: Soft mid-open syllable
  'M 62 68 Q 80 81 98 68 Q 80 72 62 68 Z',
  // 2: Expressive open vowel
  'M 59 68 Q 80 90 101 68 Q 80 73 59 68 Z',
  // 3: Compact consonant pause
  'M 65 69 Q 80 78 95 69',
  // 4: Joyful wide emphasis
  'M 57 67 Q 80 94 103 67 Q 80 72 57 67 Z',
]

// Natural speech syllable cadence (varied rhythm instead of robotic 0-1-2-3 loop)
const SPEECH_CADENCE = [1, 2, 1, 4, 2, 3, 1, 2, 4, 1, 0, 2, 3, 1, 2, 1]

/**
 * Articulated 3D Pixar-style MyITSoft robot mascot with hierarchical Live2D-style
 * body rigging (grounded legs, breathing torso, independent gesturing arms,
 * nodding/tilting head, and expressive lip-synced visor face).
 */
export const MyITSoftRobotCharacter = memo(function MyITSoftRobotCharacter({
  isTalking,
  accent,
}: MyITSoftRobotCharacterProps) {
  const [mouthFrame, setMouthFrame] = useState(0)
  const [emotionIdx, setEmotionIdx] = useState(0)
  const [blinking, setBlinking] = useState(false)

  const upperBodyRef = useRef<HTMLDivElement>(null)
  const headRigRef = useRef<HTMLDivElement>(null)
  const leftArmRef = useRef<HTMLDivElement>(null)
  const rightArmRef = useRef<HTMLDivElement>(null)
  const eyesGroupRef = useRef<SVGGElement>(null)
  const auraRef = useRef<HTMLDivElement>(null)
  const talkingRef = useRef(isTalking)
  talkingRef.current = isTalking

  // Organic 60fps hierarchical body, arm, head & gaze animation
  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = 0
    let energy = talkingRef.current ? 1 : 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const t = (now - startTime) * 0.001
      const targetEnergy = talkingRef.current ? 1 : 0
      // Smooth spring-like blend between idle and expressive talking
      energy += (targetEnergy - energy) * 0.055

      // 1. Breathing & expressive torso lean (grounded at hips)
      const breath = Math.sin(t * 2.1) * 0.5 + 0.5
      const talkCadence = Math.sin(t * 3.1) * 0.6 + Math.sin(t * 5.2 + 0.8) * 0.4
      const torsoScaleY = 1 + breath * 0.011 + energy * (0.006 + talkCadence * 0.006)
      const torsoScaleX = 1 - breath * 0.004 + energy * 0.004
      const torsoY = -breath * 2.2 - energy * (2.5 + Math.sin(t * 3.1) * 2.8)
      const torsoRot = Math.sin(t * 1.15) * 0.9 + energy * (Math.sin(t * 2.2) * 2.4 + Math.sin(t * 3.7) * 0.9)

      if (upperBodyRef.current) {
        upperBodyRef.current.style.transform =
          `translate3d(0, ${torsoY.toFixed(2)}px, 0) rotate(${torsoRot.toFixed(2)}deg) scale(${torsoScaleX.toFixed(4)}, ${torsoScaleY.toFixed(4)})`
      }

      // 2. Expressive head nods, empathetic tilts & subtle 3D turn toward listener
      const headIdleTilt = Math.sin(t * 0.9 + 0.6) * 1.6
      const headTalkNodY = Math.sin(t * 4.4) * 2.4 + Math.sin(t * 2.6 + 1.1) * 1.8
      const headTalkTilt = Math.sin(t * 1.85 + 0.4) * 4.2 + Math.sin(t * 3.3) * 1.6
      const headTilt = headIdleTilt * (1 - energy * 0.5) + headTalkTilt * energy
      const headNodY = Math.sin(t * 1.8) * 0.8 + headTalkNodY * energy
      const headTurnY = Math.sin(t * 1.35) * 2.5 + energy * Math.sin(t * 2.15 + 0.7) * 5.5
      const headPitchX = energy * (Math.sin(t * 4.1) * 3.8 - 1.2)

      if (headRigRef.current) {
        headRigRef.current.style.transform =
          `perspective(900px) translate3d(0, ${headNodY.toFixed(2)}px, 0) rotateX(${headPitchX.toFixed(2)}deg) rotateY(${headTurnY.toFixed(2)}deg) rotateZ(${headTilt.toFixed(2)}deg)`
      }

      // 3. Left arm (raised hand) — natural explaining emphasis gestures
      const leftIdle = Math.sin(t * 1.5 + 0.4) * 1.8
      const leftGesture =
        Math.sin(t * 2.85) * 6.5 +
        Math.sin(t * 4.9 + 0.9) * 3.2 +
        Math.sin(t * 1.4) * 2.5
      const leftRot = leftIdle + energy * leftGesture
      const leftLift = energy * (-Math.abs(Math.sin(t * 2.85)) * 4.5)

      if (leftArmRef.current) {
        leftArmRef.current.style.transform =
          `translate3d(0, ${leftLift.toFixed(2)}px, 0) rotate(${leftRot.toFixed(2)}deg)`
      }

      // 4. Right arm (open presenting hand) — counter-phase human gesture flow
      const rightIdle = Math.sin(t * 1.35 + 2.2) * 1.6
      const rightGesture =
        Math.sin(t * 2.45 + 2.1) * 6.2 +
        Math.sin(t * 4.3 + 0.3) * 2.8 -
        Math.sin(t * 1.6) * 2.2
      const rightRot = rightIdle + energy * rightGesture
      const rightLift = energy * (-Math.abs(Math.sin(t * 2.45 + 2.1)) * 3.8)

      if (rightArmRef.current) {
        rightArmRef.current.style.transform =
          `translate3d(0, ${rightLift.toFixed(2)}px, 0) rotate(${rightRot.toFixed(2)}deg)`
      }

      // 5. Subtle natural eye gaze (glancing warmly toward questions & viewer)
      const gazeX = Math.sin(t * 0.85) * 2.2 + energy * Math.sin(t * 1.7 + 0.5) * 2.8
      const gazeY = Math.sin(t * 1.2 + 1.0) * 1.0 + energy * Math.sin(t * 2.9) * 1.4
      if (eyesGroupRef.current) {
        eyesGroupRef.current.style.transform = `translate3d(${gazeX.toFixed(2)}px, ${gazeY.toFixed(2)}px, 0)`
      }

      // 6. Reactive soft voice aura
      if (auraRef.current) {
        const pulse = 0.24 + energy * (0.24 + Math.abs(Math.sin(t * 5.2)) * 0.14)
        auraRef.current.style.opacity = pulse.toFixed(3)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Natural varied syllable lip-sync while speaking
  useEffect(() => {
    if (!isTalking) {
      setMouthFrame(0)
      return
    }
    let step = 0
    const id = window.setInterval(() => {
      step = (step + 1) % SPEECH_CADENCE.length
      setMouthFrame(SPEECH_CADENCE[step] ?? 1)
    }, 115)
    return () => window.clearInterval(id)
  }, [isTalking])

  // Warm emotion transitions synced to natural phrase length (~1.4s)
  useEffect(() => {
    if (!isTalking) {
      setEmotionIdx(0)
      return
    }
    const id = window.setInterval(() => {
      setEmotionIdx((e) => (e + 1) % TALK_EMOTIONS.length)
    }, 1450)
    return () => window.clearInterval(id)
  }, [isTalking])

  // Natural human blinking both while idle and while speaking
  useEffect(() => {
    let timeoutId = 0
    const intervalId = window.setInterval(
      () => {
        setBlinking(true)
        timeoutId = window.setTimeout(() => setBlinking(false), 135)
      },
      isTalking ? 2900 : 3400,
    )
    return () => {
      window.clearInterval(intervalId)
      window.clearTimeout(timeoutId)
    }
  }, [isTalking])

  const emotion: Emotion = isTalking
    ? TALK_EMOTIONS[emotionIdx] ?? 'explaining'
    : 'happy'

  return (
    <div className="relative z-10 flex items-center justify-center">
      {/* Reactive logo-blue aura behind robot */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[34%] left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[72px] sm:h-72 sm:w-72"
        style={{
          opacity: 0.24,
          background: `radial-gradient(circle, ${accent}88 0%, rgba(37,99,235,0.3) 55%, transparent 80%)`,
        }}
      />

      {/* Bigger, grounded 3:4 articulated mascot rig */}
      <div className="relative aspect-[3/4] w-[min(275px,100%)] drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)] min-[380px]:w-[320px] sm:w-[395px] lg:w-[445px] xl:w-[475px]">
        {/* LAYER 1: Grounded Legs & Shoes */}
        <img
          src="/images/faq-robot-mascot.png"
          alt="MyITSoft AI Assistant"
          draggable={false}
          loading="lazy"
          decoding="async"
          style={{ clipPath: LEGS_CLIP, WebkitClipPath: LEGS_CLIP }}
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
        />

        {/* LAYER 2: Hierarchical Upper Body Rig (pivoted at hips) */}
        <div
          ref={upperBodyRef}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: '50% 67.5%' }}
        >
          {/* Left Expressive Arm (pivoted inside left sleeve/elbow) */}
          <div
            ref={leftArmRef}
            className="absolute inset-0 will-change-transform"
            style={{ transformOrigin: '30% 51%' }}
          >
            <img
              src="/images/faq-robot-mascot.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              style={{ clipPath: LEFT_ARM_CLIP, WebkitClipPath: LEFT_ARM_CLIP }}
              className="pointer-events-none h-full w-full select-none object-contain"
            />
          </div>

          {/* Right Expressive Arm (pivoted inside right sleeve/elbow) */}
          <div
            ref={rightArmRef}
            className="absolute inset-0 will-change-transform"
            style={{ transformOrigin: '67% 54%' }}
          >
            <img
              src="/images/faq-robot-mascot.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              style={{ clipPath: RIGHT_ARM_CLIP, WebkitClipPath: RIGHT_ARM_CLIP }}
              className="pointer-events-none h-full w-full select-none object-contain"
            />
          </div>

          {/* Torso & T-Shirt (sits cleanly over shoulder joints to hide arm seams) */}
          <img
            src="/images/faq-robot-mascot.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            loading="lazy"
            decoding="async"
            style={{ clipPath: TORSO_CLIP, WebkitClipPath: TORSO_CLIP }}
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
          />

          {/* Expressive Head + Hat + Live Animated Visor Face (pivoted at neck) */}
          <div
            ref={headRigRef}
            className="absolute inset-0 will-change-transform"
            style={{ transformOrigin: '51% 41.2%' }}
          >
            <img
              src="/images/faq-robot-mascot.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              loading="lazy"
              decoding="async"
              style={{ clipPath: HEAD_CLIP, WebkitClipPath: HEAD_CLIP }}
              className="pointer-events-none h-full w-full select-none object-contain"
            />

            {/* LIVE ANIMATED GLOWING LOGO-BLUE EYES & MOUTH LOCKED TO VISOR */}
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
                {/* EYES with subtle organic gaze tracking */}
                <g ref={eyesGroupRef}>
                  {blinking ? (
                    <>
                      <line
                        x1="34"
                        y1="42"
                        x2="64"
                        y2="42"
                        stroke="#60a5fa"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="96"
                        y1="42"
                        x2="126"
                        y2="42"
                        stroke="#60a5fa"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                    </>
                  ) : emotion === 'happy' ? (
                    <>
                      <path
                        d="M 33 48 Q 49 24 65 48"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="8.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 95 48 Q 111 24 127 48"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="8.5"
                        strokeLinecap="round"
                      />
                    </>
                  ) : emotion === 'wink' ? (
                    <>
                      <path
                        d="M 33 48 Q 49 24 65 48"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="8.5"
                        strokeLinecap="round"
                      />
                      <circle cx="111" cy="40" r="12.5" fill="#60a5fa" />
                      <circle cx="107" cy="36" r="4" fill="#ffffff" />
                    </>
                  ) : emotion === 'excited' ? (
                    <>
                      <circle cx="49" cy="40" r="13.5" fill="#3b9eff" />
                      <circle cx="45" cy="36" r="4.5" fill="#ffffff" />
                      <circle cx="111" cy="40" r="13.5" fill="#3b9eff" />
                      <circle cx="107" cy="36" r="4.5" fill="#ffffff" />
                    </>
                  ) : (
                    /* Explaining */
                    <>
                      <rect x="38" y="27" width="22" height="27" rx="11" fill="#60a5fa" />
                      <circle cx="45" cy="34" r="4" fill="#ffffff" />
                      <rect x="100" y="27" width="22" height="27" rx="11" fill="#60a5fa" />
                      <circle cx="107" cy="34" r="4" fill="#ffffff" />
                    </>
                  )}
                </g>

                {/* ANIMATED TALKING MOUTH */}
                <path
                  d={MOUTH_PATHS[mouthFrame]}
                  fill={mouthFrame === 1 || mouthFrame === 2 || mouthFrame === 4 ? '#60a5fa' : 'none'}
                  fillOpacity={mouthFrame === 1 || mouthFrame === 2 || mouthFrame === 4 ? '0.92' : '0'}
                  stroke="#60a5fa"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
})
