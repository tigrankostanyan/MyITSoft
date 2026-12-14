import { useEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '~/components/shop/Navbar'
import { FeaturedWorksSection } from '~/components/home/FeaturedWorksSection'
import { NewsletterFooter } from '~/components/home/NewsletterFooter'
import { useUIStore } from '~/store/ui-store'

export const Route = createFileRoute('/cases')({
  head: () => ({
    meta: [
      { title: 'Case Studies — MyITSoft' },
      {
        name: 'description',
        content:
          'Selected projects and measurable business outcomes engineered by MyITSoft — web platforms, CRM/ERP automation, and AI sales bots.',
      },
    ],
  }),
  component: CasesPage,
})

function CasesPage() {
  useEffect(() => {
    useUIStore.getState().dismissPreloader()
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="bg-site-ambient min-h-screen overflow-x-clip text-white">
      <Navbar activePage="works" />

      <main>
        <FeaturedWorksSection standalone />
      </main>

      <NewsletterFooter />
    </div>
  )
}
