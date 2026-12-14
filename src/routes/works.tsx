import { useCallback, useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '~/components/shop/Navbar'
import { NewsletterFooter } from '~/components/home/NewsletterFooter'
import { WorksCtaBanner } from '~/components/works/WorksCtaBanner'
import { WorkPreviewModal } from '~/components/works/WorkPreviewModal'
import { WorksSphere3D } from '~/components/works/WorksSphere3D'
import { WORK_PROJECTS, type WorkProject } from '~/data/works'
import { useTranslations, useUIStore } from '~/store/ui-store'

export const Route = createFileRoute('/works')({
  head: () => ({
    meta: [
      { title: 'Our Works — MyITSoft' },
      {
        name: 'description',
        content:
          'Explore websites, e-commerce stores, custom web platforms, and business automation systems engineered by MyITSoft.',
      },
    ],
  }),
  component: WorksPage,
})

function WorksPage() {
  const { t, locale } = useTranslations()
  const [modalIndex, setModalIndex] = useState<number | null>(null)
  const lenisRef = useRef<import('lenis').default | null>(null)

  useEffect(() => {
    if (modalIndex !== null) {
      lenisRef.current?.stop()
    } else {
      lenisRef.current?.start()
    }
  }, [modalIndex])

  useEffect(() => {
    useUIStore.getState().dismissPreloader()
    window.scrollTo(0, 0)

    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches
    if (!isFinePointer) return

    let destroyed = false
    let loading = false
    let lenisInstance: import('lenis').default | null = null

    const initLenis = () => {
      if (destroyed || loading || lenisInstance) return
      loading = true
      cleanup()
      import('lenis')
        .then(({ default: Lenis }) => {
          if (destroyed) return
          lenisInstance = new Lenis({
            autoRaf: true,
            lerp: 0.095,
            smoothWheel: true,
            wheelMultiplier: 0.95,
          })
          lenisRef.current = lenisInstance
        })
        .catch(() => {})
    }

    const triggers: (keyof WindowEventMap)[] = ['wheel', 'pointerdown', 'keydown']
    const cleanup = () => {
      for (const evt of triggers) {
        window.removeEventListener(evt, initLenis)
      }
    }
    for (const evt of triggers) {
      window.addEventListener(evt, initLenis, { passive: true, once: true })
    }

    return () => {
      destroyed = true
      cleanup()
      lenisInstance?.destroy()
      lenisRef.current = null
    }
  }, [])

  const handleOpenModal = useCallback((project: WorkProject) => {
    const idx = WORK_PROJECTS.findIndex((p) => p.id === project.id)
    setModalIndex(idx >= 0 ? idx : 0)
  }, [])

  const activeModalProject =
    modalIndex !== null ? WORK_PROJECTS[modalIndex] ?? null : null

  return (
    <div className="bg-site-ambient min-h-screen overflow-x-clip text-white">
      <Navbar activePage="works" />

      <main>
        <WorksSphere3D
          projects={WORK_PROJECTS}
          locale={locale}
          loadingLabel={t.worksPage.loadingPreview}
          onSelectProject={handleOpenModal}
        />

        <WorksCtaBanner
          eyebrow={t.worksPage.ctaEyebrow}
          title={t.worksPage.ctaTitle}
          description={t.worksPage.ctaDesc}
          buttonLabel={t.worksPage.ctaButton}
        />
      </main>

      <NewsletterFooter />

      <WorkPreviewModal
        project={activeModalProject}
        hasNavigation={WORK_PROJECTS.length > 1}
        onPrev={() =>
          setModalIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + WORK_PROJECTS.length) % WORK_PROJECTS.length,
          )
        }
        onNext={() =>
          setModalIndex((prev) =>
            prev === null ? 0 : (prev + 1) % WORK_PROJECTS.length,
          )
        }
        locale={locale}
        categoryLabel={
          activeModalProject ? t.worksPage.filters[activeModalProject.category] : ''
        }
        visitSiteLabel={t.worksPage.visitSite}
        closeLabel={t.worksPage.closePreview}
        loadingLabel={t.worksPage.loadingPreview}
        onClose={() => setModalIndex(null)}
      />
    </div>
  )
}
