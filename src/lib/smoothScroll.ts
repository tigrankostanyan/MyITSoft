type LenisLike = {
  scrollTo: (
    target: number | HTMLElement,
    options?: {
      duration?: number
      easing?: (t: number) => number
      offset?: number
    },
  ) => void
}

let activeLenis: LenisLike | null = null
let activeRafId = 0

/** Gentle quartic ease-out: glides softly into place with zero abrupt snap. */
export function softEaseOut(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}

export function setActiveLenis(instance: LenisLike | null) {
  activeLenis = instance
}

function cancelFallbackScroll() {
  if (activeRafId) {
    cancelAnimationFrame(activeRafId)
    activeRafId = 0
  }
}

/**
 * Smoothly glides the viewport to a target element or Y coordinate.
 * Uses Lenis when active on desktop, or a silky 60fps quartic-eased rAF scroll
 * everywhere else (including mobile and touch devices).
 */
export function smoothScrollTo(
  target: HTMLElement | number,
  options?: { durationMs?: number; offset?: number },
) {
  if (typeof window === 'undefined') return

  const durationMs = options?.durationMs ?? 1350
  const offset = options?.offset ?? 0

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced) {
    const destY =
      typeof target === 'number'
        ? target + offset
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset)
    window.scrollTo(0, destY)
    return
  }

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      duration: durationMs / 1000,
      easing: softEaseOut,
      offset,
    })
    return
  }

  cancelFallbackScroll()

  const startY = window.scrollY
  const rawDestY =
    typeof target === 'number'
      ? target + offset
      : target.getBoundingClientRect().top + window.scrollY + offset
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const destY = Math.max(0, Math.min(maxScroll, rawDestY))
  const delta = destY - startY

  if (Math.abs(delta) < 2) return

  const startTime = performance.now()

  const stopOnUserInput = () => {
    cancelFallbackScroll()
    cleanup()
  }

  const cleanup = () => {
    window.removeEventListener('wheel', stopOnUserInput)
    window.removeEventListener('touchstart', stopOnUserInput)
    window.removeEventListener('keydown', stopOnUserInput)
  }

  window.addEventListener('wheel', stopOnUserInput, { passive: true, once: true })
  window.addEventListener('touchstart', stopOnUserInput, { passive: true, once: true })
  window.addEventListener('keydown', stopOnUserInput, { passive: true, once: true })

  const step = (now: number) => {
    const elapsed = now - startTime
    const t = Math.min(1, elapsed / durationMs)
    const eased = softEaseOut(t)
    window.scrollTo(0, startY + delta * eased)

    if (t < 1) {
      activeRafId = requestAnimationFrame(step)
    } else {
      activeRafId = 0
      cleanup()
    }
  }

  activeRafId = requestAnimationFrame(step)
}

export function smoothScrollToId(
  id: string,
  options?: { durationMs?: number; offset?: number },
) {
  if (typeof document === 'undefined') return
  const el = document.getElementById(id)
  if (el) {
    smoothScrollTo(el, options)
  }
}
