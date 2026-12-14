import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, FolderOpen, Globe, LayoutGrid } from 'lucide-react'
import { Navbar } from '~/components/shop/Navbar'
import { NewsletterFooter } from '~/components/home/NewsletterFooter'
import { WorkCard, WorkCardClipDef } from '~/components/works/WorkCard'
import { WorksCtaBanner } from '~/components/works/WorksCtaBanner'
import { WorksFilterBar, type WorksFilterValue } from '~/components/works/WorksFilterBar'
import { WorkPreviewModal } from '~/components/works/WorkPreviewModal'
import { WorksSphere3D } from '~/components/works/WorksSphere3D'
import { WORK_PROJECTS, type WorkCategory, type WorkProject } from '~/data/works'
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

const CATEGORY_ORDER: WorkCategory[] = ['websites', 'ecommerce', 'platforms', 'automation']

function WorksPage() {
  const { t, locale } = useTranslations()
  const [activeCategory, setActiveCategory] = useState<WorksFilterValue>('all')
  const [modalIndex, setModalIndex] = useState<number | null>(null)
  const [displayMode, setDisplayMode] = useState<'sphere' | 'grid'>('sphere')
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

  const filterOptions = useMemo(() => {
    const counts: Record<WorkCategory, number> = {
      websites: 0,
      ecommerce: 0,
      platforms: 0,
      automation: 0,
    }
    for (const project of WORK_PROJECTS) {
      counts[project.category] += 1
    }

    return [
      { value: 'all' as const, label: t.worksPage.filters.all, count: WORK_PROJECTS.length },
      ...CATEGORY_ORDER.filter((cat) => counts[cat] > 0).map((cat) => ({
        value: cat,
        label: t.worksPage.filters[cat],
        count: counts[cat],
      })),
    ]
  }, [t.worksPage.filters])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return WORK_PROJECTS
    return WORK_PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const handleCategoryChange = useCallback((next: WorksFilterValue) => {
    setActiveCategory(next)
    setModalIndex(null)
  }, [])

  const handleOpenModal = useCallback(
    (project: WorkProject) => {
      const idx = filteredProjects.findIndex((p) => p.id === project.id)
      setModalIndex(idx >= 0 ? idx : 0)
    },
    [filteredProjects],
  )

  const activeModalProject =
    modalIndex !== null ? filteredProjects[modalIndex] ?? null : null

  return (
    <div className="bg-site-ambient min-h-screen overflow-x-clip text-white">
      <WorkCardClipDef />
      <Navbar activePage="works" />

      <main>
        {/* View Mode Switcher Pill (3D Sphere vs Grid) */}
        <div className="fixed top-20 right-4 z-40 sm:top-24 sm:right-8">
          <div className="inline-flex items-center rounded-full border border-white/15 bg-[#070b16]/85 p-1 shadow-xl backdrop-blur-xl">
            <button
              type="button"
              onClick={() => setDisplayMode('sphere')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] font-bold uppercase transition cursor-pointer ${
                displayMode === 'sphere'
                  ? 'bg-white text-[#070b16]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D</span>
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono-tech text-[10px] font-bold uppercase transition cursor-pointer ${
                displayMode === 'grid'
                  ? 'bg-white text-[#070b16]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {displayMode === 'sphere' ? (
          <WorksSphere3D
            projects={WORK_PROJECTS}
            locale={locale}
            loadingLabel={t.worksPage.loadingPreview}
            onSelectProject={handleOpenModal}
          />
        ) : (
          <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
          <div className="site-container">
            <div className="mx-auto max-w-[1320px]">
              {/* Clean Editorial Header matching the reference layout */}
              <div className="inline-flex items-center rounded-full border border-white/25 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-white/90">
                {t.navbar.works}
              </div>

              <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {t.worksPage.title} {t.worksPage.titleHighlight}
              </h1>

              <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <p className="max-w-xl text-sm leading-relaxed text-white/68 sm:text-base">
                  {t.worksPage.subtitle}
                </p>

                <Link
                  to="/contact"
                  className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3 font-heading text-xs font-semibold tracking-wide text-[#0b1122] shadow-[0_12px_32px_-8px_rgba(255,255,255,0.3)] transition-all duration-250 hover:bg-[#38bdf8] hover:text-[#040710]"
                >
                  <span>{t.worksPage.ctaButton}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Minimal category filters */}
              <div className="mt-8">
                <WorksFilterBar
                  options={filterOptions}
                  active={activeCategory}
                  onChange={handleCategoryChange}
                />
              </div>

              {/* 3-Column Signature Cutout Cards Grid */}
              {filteredProjects.length > 0 ? (
                <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                  {filteredProjects.map((project) => (
                    <WorkCard
                      key={project.id}
                      project={project}
                      categoryLabel={t.worksPage.filters[project.category]}
                      visitSiteLabel={t.worksPage.visitSite}
                      quickPreviewLabel={t.worksPage.quickPreview}
                      loadingLabel={t.worksPage.loadingPreview}
                      onQuickPreview={handleOpenModal}
                    />
                  ))}
                </div>
              ) : (
                <div className="mx-auto mt-12 max-w-lg rounded-3xl border border-white/10 bg-[#0b1122]/85 p-10 text-center">
                  <FolderOpen className="mx-auto h-10 w-10 text-[#38bdf8]/70" aria-hidden="true" />
                  <h2 className="mt-4 font-heading text-lg font-bold text-white">
                    {t.worksPage.emptyTitle}
                  </h2>
                  <p className="mt-2 text-sm text-sky-100/70">{t.worksPage.emptyDesc}</p>
                </div>
              )}
            </div>
          </div>
        </section>
        )}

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
        hasNavigation={filteredProjects.length > 1}
        onPrev={() =>
          setModalIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + filteredProjects.length) % filteredProjects.length,
          )
        }
        onNext={() =>
          setModalIndex((prev) =>
            prev === null ? 0 : (prev + 1) % filteredProjects.length,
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
