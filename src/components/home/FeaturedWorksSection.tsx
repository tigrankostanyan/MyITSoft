import { memo } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { SitePreviewImage } from '~/components/works/SitePreviewImage'
import { WORK_PROJECTS } from '~/data/works'
import { useTranslations } from '~/store/ui-store'

interface FeaturedWorksSectionProps {
  standalone?: boolean
}

export const FeaturedWorksSection = memo(function FeaturedWorksSection({
  standalone = false,
}: FeaturedWorksSectionProps) {
  const { t, locale } = useTranslations()

  const copy =
    locale === 'hy'
      ? {
          eyebrow: 'ԻՐԱԿԱՆ ԱՐԴՅՈՒՆՔՆԵՐ',
          title: 'Ընտրված նախագծեր և',
          titleHighlight: 'լուծումներ',
          subtitle:
            'Յուրաքանչյուր համակարգ ստեղծվում է չափելի բիզնես արդյունքի՝ արագության, ավտոմատացման և վաճառքների աճի համար։',
          allWorks: 'Դիտել բոլոր աշխատանքները',
          discuss: 'Քննարկել նման նախագիծ',
        }
      : locale === 'ru'
        ? {
            eyebrow: 'РЕАЛЬНЫЕ РЕЗУЛЬТАТЫ',
            title: 'Избранные проекты и',
            titleHighlight: 'решения',
            subtitle:
              'Каждая система создаётся ради измеримого результата: скорости, автоматизации и роста продаж.',
            allWorks: 'Смотреть все работы',
            discuss: 'Обсудить похожий проект',
          }
        : {
            eyebrow: 'PROVEN OUTCOMES',
            title: 'Selected projects &',
            titleHighlight: 'case studies',
            subtitle:
              'Every platform is engineered for measurable business impact — speed, automation, and revenue growth.',
            allWorks: 'View all works',
            discuss: 'Discuss a similar project',
          }

  return (
    <section
      id="featured-works"
      className={`relative overflow-x-clip bg-[#070b16] ${
        standalone
          ? 'pt-28 pb-20 sm:pt-36 sm:pb-28'
          : 'border-t border-white/10 py-20 sm:py-28'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 80% 10%, rgba(56, 189, 248, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="site-container relative z-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.2em] text-[#38bdf8] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#00e5ff]" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </div>
            <h2 className="font-display text-[clamp(1.85rem,4.5vw,3.8rem)] leading-[1.03] tracking-tight text-white uppercase">
              {copy.title}{' '}
              <span className="bg-gradient-to-r from-[#bae6fd] via-[#38bdf8] to-[#00e5ff] bg-clip-text text-transparent">
                {copy.titleHighlight}
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <Link
            to="/works"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3.5 font-heading text-xs font-bold tracking-[0.08em] text-white uppercase transition hover:border-[#38bdf8] hover:bg-[#38bdf8] hover:text-[#070b16]"
          >
            <span>{copy.allWorks}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* 2x2 Case Study Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
          {WORK_PROJECTS.map((project) => {
            const desc =
              project.description?.[locale] ?? project.description?.en ?? ''
            const metric = project.metric?.[locale] ?? project.metric?.en

            return (
              <article
                key={project.id}
                className="group relative flex flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#0b1122]/85 transition-all duration-300 hover:-translate-y-1 hover:border-[#38bdf8]/40 hover:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.9)]"
              >
                {/* Media: Live desktop screenshot */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-[16/10] overflow-hidden bg-[#060a16]"
                >
                  <SitePreviewImage
                    url={project.url}
                    title={project.title ?? project.id}
                    customImage={project.image}
                    accent={project.accent}
                    size="card"
                    loadingLabel={t.worksPage.loadingPreview}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0b1122] via-[#0b1122]/15 to-transparent"
                  />

                  <div className="absolute top-4 right-4 left-4 z-20 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#060a16]/80 px-3 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-sky-200 uppercase backdrop-blur-md">
                      {t.worksPage.filters[project.category]}
                    </span>
                    {metric && (
                      <span className="rounded-full border border-[#38bdf8]/40 bg-[#07152e]/85 px-3 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-[#00e5ff] backdrop-blur-md">
                        {metric}
                      </span>
                    )}
                  </div>
                </a>

                {/* Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      {project.year && (
                        <span className="font-mono-tech text-xs text-white/45 tabular-nums">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-white/68">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {(project.tags ?? []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-bold tracking-wide text-[#38bdf8] transition hover:text-white"
                    >
                      <span>{copy.discuss}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
})

export default FeaturedWorksSection
