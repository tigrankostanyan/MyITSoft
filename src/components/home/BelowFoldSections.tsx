import { lazy, Suspense } from 'react'

const ServicesSection = lazy(() => import('~/components/home/ServicesSection'))
const WhoWeWorkWithSection = lazy(() => import('~/components/home/WhoWeWorkWithSection'))
const TestimonialsSection = lazy(() => import('~/components/home/TestimonialsSection'))
const FaqSection = lazy(() => import('~/components/home/FaqSection'))
const LaunchSequenceSection = lazy(() => import('~/components/home/LaunchSequenceSection'))
const NewsletterFooter = lazy(() => import('~/components/home/NewsletterFooter'))

interface BelowFoldMainSectionsProps {
  onJumpTo: (id: string) => void
}

/** Lazy-loaded below-fold sections rendered inside <main> after hero paint. */
export function BelowFoldMainSections({ onJumpTo }: BelowFoldMainSectionsProps) {
  return (
    <>
      <Suspense fallback={null}>
        <ServicesSection onJumpTo={onJumpTo} />
      </Suspense>

      <Suspense fallback={null}>
        <WhoWeWorkWithSection />
      </Suspense>

      <Suspense fallback={null}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={null}>
        <FaqSection />
      </Suspense>

      <Suspense fallback={null}>
        <LaunchSequenceSection />
      </Suspense>
    </>
  )
}

/** Lazy-loaded site footer rendered directly after </main>. */
export function BelowFoldFooter({ onJumpTo }: { onJumpTo: (id: string) => void }) {
  return (
    <Suspense fallback={null}>
      <NewsletterFooter onJumpTo={onJumpTo} />
    </Suspense>
  )
}
