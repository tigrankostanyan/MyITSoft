import { startTransition, useCallback, useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { useUIStore } from '~/store/ui-store'
import { smoothScrollTo } from '~/lib/smoothScroll'
import { useHomeScrollChoreography } from '~/lib/useHomeScrollChoreography'
import { Preloader } from '~/components/shop/Preloader'
import { Navbar } from '~/components/shop/Navbar'
import { HeroSection } from '~/components/home/HeroSection'
import {
  BelowFoldFooter,
  BelowFoldMainSections,
} from '~/components/home/BelowFoldSections'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [
      {
        rel: 'preload',
        as: 'image',
        href: '/myitsoft-logo.webp',
        fetchPriority: 'high',
      },
    ],
  }),
  component: Home,
})

function Home() {
  const heroTrackRef = useRef<HTMLDivElement>(null)
  const scrollProgressRef = useRef(0)
  const heroLogoRefs = useRef<(HTMLDivElement | null)[]>([])
  const heroDarkenRef = useRef<HTMLDivElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)

  const [belowFoldMounted, setBelowFoldMounted] = useState(false)

  const handleHeroReady = useCallback(() => {
    startTransition(() => setBelowFoldMounted(true))
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        useUIStore.getState().setHeroReady(true)
      })
    })
  }, [])

  useEffect(() => {
    if (belowFoldMounted) return
    const timer = window.setTimeout(() => {
      startTransition(() => setBelowFoldMounted(true))
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [belowFoldMounted])

  const overlayOpen = useUIStore((s) => s.inspectorId !== null || s.preloaderOpen)

  const lenisRef = useHomeScrollChoreography({
    heroTrackRef,
    scrollProgressRef,
    heroLogoRefs,
    heroDarkenRef,
    heroContentRef,
    overlayOpen,
  })

  const jumpTo = useCallback(
    (id: string) => {
      const scrollToTarget = (el: HTMLElement) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, {
            duration: 1.45,
            easing: (t) => 1 - Math.pow(1 - t, 4),
          })
        } else {
          smoothScrollTo(el, { durationMs: 1450 })
        }
      }

      const existing = document.getElementById(id)
      if (existing) {
        scrollToTarget(existing)
        return
      }

      if (id !== 'hero') {
        setBelowFoldMounted(true)
        let frames = 0
        const waitForTarget = () => {
          const el = document.getElementById(id)
          if (el) {
            scrollToTarget(el)
            return
          }
          frames += 1
          if (frames < 120) {
            requestAnimationFrame(waitForTarget)
          }
        }
        requestAnimationFrame(waitForTarget)
      }
    },
    [lenisRef],
  )

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070b16] text-white">
      <Preloader />
      <Navbar onJumpTo={jumpTo} />

      <main>
        <HeroSection
          heroTrackRef={heroTrackRef}
          scrollProgressRef={scrollProgressRef}
          heroLogoRefs={heroLogoRefs}
          heroDarkenRef={heroDarkenRef}
          heroContentRef={heroContentRef}
          onJumpTo={jumpTo}
          onHeroReady={handleHeroReady}
        />

        {belowFoldMounted ? (
          <BelowFoldMainSections onJumpTo={jumpTo} />
        ) : (
          <div
            className="min-h-[120vh]"
            aria-hidden="true"
            style={{ contain: 'layout paint style' }}
          />
        )}
      </main>

      {belowFoldMounted && <BelowFoldFooter onJumpTo={jumpTo} />}
    </div>
  )
}
