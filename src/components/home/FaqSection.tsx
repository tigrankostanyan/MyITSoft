import { memo, useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useTranslations } from '~/store/ui-store'
import { ScrollRise } from './ScrollRise'
import { FAQS } from './faq/faqData'
import { FaqRobotMascot } from './faq/FaqRobotMascot'

export const FaqSection = memo(function FaqSection() {
  const { t, locale } = useTranslations()

  const [activeIndex, setActiveIndex] = useState(0)
  const [interactionCount, setInteractionCount] = useState(0)

  const localizedFaqs = useMemo(
    () =>
      FAQS.map((item, idx) => {
        const tr = t.faq.items[idx]
        return tr ? { ...item, ...tr } : item
      }),
    [t.faq.items],
  )

  const selectedFaq = localizedFaqs[activeIndex] ?? localizedFaqs[0]

  const hintLabel =
    locale === 'hy'
      ? 'Սեղմեք հարցի վրա՝ AI օգնականը կպատասխանի'
      : locale === 'ru'
        ? 'Нажмите на вопрос — AI-помощник ответит'
        : 'Click any question — our AI assistant will answer'

  return (
    <section
      id="faq"
      className="relative overflow-x-clip border-t border-white/10 bg-[#070b16] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 64% 50% at 72% 40%, rgba(59, 158, 255, 0.14) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 72%)',
        }}
      />

      <div className="site-container relative z-10">
        {/* Header */}
        <ScrollRise distance={50} fromScale={0.97}>
          <div className="max-w-3xl">
            <h2 className="font-display break-words text-[clamp(1.5rem,5vw,3.6rem)] leading-[1.04] tracking-tight text-white uppercase">
              {t.faq.titlePrefix}{' '}
              <span className="text-[#3b9eff]">
                {t.faq.titleHighlight}
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm text-blue-100/70 sm:text-base">
              {hintLabel}
            </p>
          </div>
        </ScrollRise>

        {/* 2-Column Interactive Layout: Left Clean Open Rows, Right Talking Robot */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT 7 COLS: Boxless Editorial Question Rows */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-[15px] w-px bg-gradient-to-b from-blue-300/40 via-blue-300/20 to-transparent min-[380px]:left-[19px] sm:left-[21px]"
            />

            {localizedFaqs.map((item, idx) => {
              const isActive = selectedFaq?.num === item.num
              const isLast = idx === localizedFaqs.length - 1
              return (
                <ScrollRise
                  key={item.num}
                  distance={44}
                  fromScale={0.98}
                  staggerIndex={Math.min(idx, 2)}
                >
                  <div className="relative">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => {
                      setActiveIndex(idx)
                      setInteractionCount((c) => c + 1)
                    }}
                    className="group flex w-full items-center justify-between gap-4 rounded-xl py-4 text-left outline-none focus:outline-none sm:py-5 cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-3 min-[380px]:gap-4 sm:gap-5">
                      <span
                        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono-tech text-[11px] font-bold tabular-nums transition-all duration-300 min-[380px]:h-10 min-[380px]:w-10 min-[380px]:text-xs sm:h-11 sm:w-11 sm:text-sm"
                        style={{
                          borderColor: isActive
                            ? item.accent
                            : 'rgba(147, 197, 253, 0.25)',
                          backgroundColor: isActive
                            ? 'rgba(15, 28, 58, 0.96)'
                            : '#070b16',
                          color: isActive ? '#ffffff' : 'rgba(147, 197, 253, 0.85)',
                          boxShadow: isActive
                            ? `0 0 24px ${item.accent}55`
                            : 'none',
                        }}
                      >
                        {item.num}
                      </span>

                      <span
                        className={`font-heading text-sm font-bold leading-snug transition-colors duration-200 sm:text-base lg:text-[17px] ${
                          isActive
                            ? 'text-white'
                            : 'text-white/80 group-hover:text-blue-200'
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>

                    <ChevronRight
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 sm:h-5 sm:w-5 ${
                        isActive
                          ? 'rotate-90 text-[#3b9eff]'
                          : 'text-white/40 group-hover:translate-x-0.5 group-hover:text-white/85'
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pl-[44px] pr-2 text-xs leading-relaxed text-blue-100/75 min-[380px]:pl-[56px] sm:pl-[64px] sm:text-sm">
                        {item.a}
                      </p>
                    </div>
                  </div>

                  {!isLast && (
                    <div className="ml-[44px] min-[380px]:ml-[56px] sm:ml-[64px]">
                      <div
                        className="h-px w-full transition-all duration-300"
                        style={{
                          background: isActive
                            ? `linear-gradient(90deg, ${item.accent}88, rgba(59, 158, 255,0.2), transparent)`
                            : 'linear-gradient(90deg, rgba(147, 197, 253,0.2), rgba(148,163,184,0.08), transparent)',
                        }}
                      />
                    </div>
                  )}
                  </div>
                </ScrollRise>
              )
            })}
          </div>

          {/* RIGHT 5 COLS: Talking AI Robot Mascot */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollRise distance={64} fromScale={0.95} staggerIndex={1}>
              {selectedFaq && (
                <FaqRobotMascot
                  question={selectedFaq.q}
                  answer={selectedFaq.a}
                  accent={selectedFaq.accent}
                  locale={locale}
                  interactionCount={interactionCount}
                />
              )}
            </ScrollRise>
          </div>
        </div>
      </div>
    </section>
  )
})
export default FaqSection
