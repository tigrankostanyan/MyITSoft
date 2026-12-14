import { memo, useEffect, useRef, type ReactNode } from 'react'
import { clamp01 } from '~/lib/scroll-math'

interface RiseConfig {
  distance: number
  fromScale: number
  fromOpacity: number
  staggerIndex: number
  startRatio: number
  endRatio: number
}

interface RiseEntry {
  el: HTMLElement
  config: RiseConfig
  current: number
}

const entries = new Set<RiseEntry>()
let rafId = 0
let listening = false
let reducedMotion = false

function computeTarget(el: HTMLElement, config: RiseConfig, vh: number, nearBottom: boolean) {
  const rect = el.getBoundingClientRect()

  // Already scrolled past or above the finish threshold -> fully revealed
  const staggerShift = config.staggerIndex * 38
  const startY = vh * config.startRatio - staggerShift
  const endY = Math.max(vh * 0.22, vh * config.endRatio - staggerShift * 1.1)

  if (nearBottom && rect.top < vh * 1.05) {
    return 1
  }

  const span = Math.max(120, startY - endY)
  return clamp01((startY - rect.top) / span)
}

function applyVisual(el: HTMLElement, progress: number, config: RiseConfig) {
  if (progress >= 0.998) {
    el.style.opacity = '1'
    el.style.transform = 'none'
    return
  }

  // Smooth cubic ease-out for natural deceleration as blocks settle into place
  const eased = 1 - Math.pow(1 - progress, 3)
  const y = (1 - eased) * config.distance
  const scale = config.fromScale + (1 - config.fromScale) * eased
  const opacity = config.fromOpacity + (1 - config.fromOpacity) * Math.min(1, eased * 1.22)

  el.style.opacity = opacity.toFixed(3)
  el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
}

function tick() {
  rafId = 0
  if (entries.size === 0) return

  const vh = window.innerHeight || 900
  const docHeight = document.documentElement.scrollHeight
  const nearBottom = window.scrollY + vh >= docHeight - 48
  let needsMore = false

  for (const entry of entries) {
    const target = computeTarget(entry.el, entry.config, vh, nearBottom)
    const diff = target - entry.current

    if (Math.abs(diff) < 0.002) {
      entry.current = target
    } else {
      entry.current += diff * 0.18
      needsMore = true
    }

    applyVisual(entry.el, entry.current, entry.config)
  }

  if (needsMore) {
    rafId = requestAnimationFrame(tick)
  }
}

function scheduleTick() {
  if (!rafId && entries.size > 0) {
    rafId = requestAnimationFrame(tick)
  }
}

function ensureListeners() {
  if (listening || typeof window === 'undefined') return
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion) return

  listening = true
  window.addEventListener('scroll', scheduleTick, { passive: true })
  window.addEventListener('resize', scheduleTick, { passive: true })
}

function maybeCleanupListeners() {
  if (!listening || entries.size > 0) return
  listening = false
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
  window.removeEventListener('scroll', scheduleTick)
  window.removeEventListener('resize', scheduleTick)
}

interface ScrollRiseProps {
  children: ReactNode
  className?: string
  /** Initial vertical offset in pixels (default 58). */
  distance?: number
  /** Initial scale before rising into place (default 0.96). */
  fromScale?: number
  /** Initial opacity before entering viewport (default 0.06). */
  fromOpacity?: number
  /** Stagger index (0, 1, 2...) to create a cascading wave as you scroll. */
  staggerIndex?: number
  /** Viewport ratio where rise begins (default 1.02 = just below fold). */
  startRatio?: number
  /** Viewport ratio where rise completes (default 0.64). */
  endRatio?: number
}

/**
 * Scroll-linked vertical rise & reveal wrapper.
 * Drives GPU-accelerated translate3d / scale / opacity directly in sync with
 * page scroll (compatible with Lenis) using a single shared rAF loop.
 */
export const ScrollRise = memo(function ScrollRise({
  children,
  className = '',
  distance = 58,
  fromScale = 0.96,
  fromOpacity = 0.06,
  staggerIndex = 0,
  startRatio = 1.02,
  endRatio = 0.64,
}: ScrollRiseProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return

    ensureListeners()
    if (reducedMotion) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }

    const config: RiseConfig = {
      distance,
      fromScale,
      fromOpacity,
      staggerIndex,
      startRatio,
      endRatio,
    }

    const vh = window.innerHeight || 900
    const docHeight = document.documentElement.scrollHeight
    const nearBottom = window.scrollY + vh >= docHeight - 48
    const initial = computeTarget(el, config, vh, nearBottom)

    const entry: RiseEntry = { el, config, current: initial }
    applyVisual(el, initial, config)
    entries.add(entry)
    scheduleTick()

    return () => {
      entries.delete(entry)
      maybeCleanupListeners()
    }
  }, [distance, fromScale, fromOpacity, staggerIndex, startRatio, endRatio])

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
})
