import { memo } from 'react'
import {
  Activity,
  Bot,
  Car,
  Layers,
  ShoppingBag,
  Sparkles,
  Star,
  Workflow,
} from 'lucide-react'
import type { Locale } from '~/i18n/types'
import { useTranslations } from '~/store/ui-store'

interface TestimonialItem {
  id: string
  company: string
  accent: string
  glowRgb: string
  icon: typeof Car
  author: Record<Locale, string>
  role: Record<Locale, string>
  initials: string
  quote: Record<Locale, string>
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mg-drive',
    company: 'MG-Drive',
    accent: '#38bdf8',
    glowRgb: '56, 189, 248',
    icon: Car,
    initials: 'ՄԳ',
    author: {
      hy: 'Միհրան Գրիգորյան',
      ru: 'Мигран Григорян',
      en: 'Mihran Grigoryan',
    },
    role: {
      hy: 'Հիմնադիր · MG-Drive',
      ru: 'Основатель · MG-Drive',
      en: 'Founder · MG-Drive',
    },
    quote: {
      hy: '«MyITSoft-ը ստեղծեց մեր ավտոդպրոցի ամբողջական հարթակը և օնլայն թեստավորման համակարգը։ Ուսանողները հեշտությամբ պատրաստվում են քննություններին, իսկ մեր օնլայն գրանցումները կրկնապատկվել են։ Ամեն փուլը հստակ էր ու ժամանակին։»',
      ru: '«MyITSoft разработали полноценную платформу для нашей автошколы с системой онлайн-тестирования. Ученики удобно готовятся к экзаменам, а количество онлайн-заявок выросло вдвое. Все этапы были прозрачными и в срок.»',
      en: '“MyITSoft built our complete driving school platform and online exam testing system. Students prepare effortlessly from mobile, and our online enrollments doubled within weeks. Every milestone was transparent and right on schedule.”',
    },
  },
  {
    id: 'savaa',
    company: 'SAVAA',
    accent: '#818cf8',
    glowRgb: '129, 140, 248',
    icon: Layers,
    initials: 'ՍԱ',
    author: {
      hy: 'Սամվել Ավետիսյան',
      ru: 'Самвел Аветисян',
      en: 'Samvel Avetisyan',
    },
    role: {
      hy: 'Տնօրեն · SAVAA',
      ru: 'Директор · SAVAA',
      en: 'Director · SAVAA',
    },
    quote: {
      hy: '«Շինանյութերի մեր եռալեզու օնլայն խանութը աշխատում է աներևակայելի արագ։ Հաճախորդները վայրկյանների ընթացքում գտնում են անհրաժեշտ Knauf նյութերը և պատվիրում առանց ավելորդ զանգերի։»',
      ru: '«Наш трёхъязычный интернет-магазин стройматериалов работает молниеносно. Клиенты за секунды находят нужную продукцию Knauf и оформляют заказы без лишних звонков.»',
      en: '“Our trilingual construction materials e-commerce store runs lightning fast. Clients find exact Knauf products in seconds and place orders without endless phone calls.”',
    },
  },
  {
    id: 'osteos',
    company: 'Osteos',
    accent: '#2dd4bf',
    glowRgb: '45, 212, 191',
    icon: Activity,
    initials: 'ԱՀ',
    author: {
      hy: 'Աննա Հարությունյան',
      ru: 'Анна Арутюнян',
      en: 'Anna Harutyunyan',
    },
    role: {
      hy: 'Կլինիկայի ղեկավար · Osteos',
      ru: 'Руководитель клиники · Osteos',
      en: 'Clinic Lead · Osteos',
    },
    quote: {
      hy: '«Շատ հաճելի էր աշխատել թիմի հետ, որը հասկանում է թե՛ դիզայնը, թե՛ հաճախորդի հոգեբանությունը։ Կայքը վստահություն է ներշնչում առաջին վայրկյանից և զգալիորեն հեշտացրել է այցերի գրանցումը։»',
      ru: '«Очень приятно работать с командой, которая понимает и дизайн, и психологию клиента. Сайт вызывает доверие с первой секунды и заметно упростил запись на приём.»',
      en: '“Working with a team that understands both clean design and patient trust was refreshing. Our new website looks calm, authoritative, and made appointment booking effortless.”',
    },
  },
  {
    id: 'plusminus',
    company: 'Plus-Minus',
    accent: '#00e5ff',
    glowRgb: '0, 229, 255',
    icon: ShoppingBag,
    initials: 'ԳՄ',
    author: {
      hy: 'Գևորգ Մանուկյան',
      ru: 'Геворг Манукян',
      en: 'Gevorg Manukyan',
    },
    role: {
      hy: 'Գործադիր տնօրեն · Plus-Minus',
      ru: 'Исполнительный директор · Plus-Minus',
      en: 'Operations Lead · Plus-Minus',
    },
    quote: {
      hy: '«Մեր օնլայն սուպերմարկետի պատվերների մեծ մասը գալիս է հեռախոսից։ MyITSoft-ը ստեղծեց այնպիսի հարմարավետ ինտերֆեյս, որ մարդիկ 2 րոպեում լցնում են զամբյուղն ու պատվիրում առաքում։»',
      ru: '«Большинство заказов в наш онлайн-супермаркет поступает с телефонов. MyITSoft сделали настолько удобный интерфейс, что клиенты за 2 минуты собирают корзину и оформляют доставку.»',
      en: '“Most of our grocery orders come from mobile. MyITSoft engineered an interface so smooth that customers fill their cart and schedule rapid delivery in under two minutes.”',
    },
  },
  {
    id: 'crm-sync',
    company: 'ArmLogix CRM',
    accent: '#a78bfa',
    glowRgb: '167, 139, 250',
    icon: Workflow,
    initials: 'ԿՍ',
    author: {
      hy: 'Կարեն Սիմոնյան',
      ru: 'Карен Симонян',
      en: 'Karen Simonyan',
    },
    role: {
      hy: 'Օպերացիոն տնօրեն',
      ru: 'Операционный директор',
      en: 'Head of Operations',
    },
    quote: {
      hy: '«1C-ի, պահեստի և վաճառքների ավտոմատացումից հետո մեր թիմը օրական խնայում է ավելի քան 4 ժամ ձեռքի աշխատանք։ Ամեն ինչ երևում է մեկ վահանակում՝ առանց սխալների։»',
      ru: '«После автоматизации 1C, склада и продаж наша команда экономит более 4 часов ручной работы ежедневно. Вся аналитика видна в одной панели без ошибок.»',
      en: '“After automating our 1C, warehouse, and sales pipeline, our team saves over 4 hours of manual work every day. Everything syncs into one clean dashboard with zero errors.”',
    },
  },
  {
    id: 'ai-sales',
    company: 'NovaRetail AI',
    accent: '#34d399',
    glowRgb: '52, 211, 153',
    icon: Bot,
    initials: 'ԼՊ',
    author: {
      hy: 'Լիլիթ Պողոսյան',
      ru: 'Лилит Погосян',
      en: 'Lilit Poghosyan',
    },
    role: {
      hy: 'Մարքեթինգի ղեկավար',
      ru: 'Руководитель маркетинга',
      en: 'Head of Marketing',
    },
    quote: {
      hy: '«Հայերեն խոսող AI բոտը Instagram-ում և Telegram-ում պատասխանում է հաճախորդներին նույնիսկ գիշերը՝ 1 վայրկյանում։ Գիշերային հայտերի կորուստը դարձավ զրո։»',
      ru: '«AI-бот в Instagram и Telegram отвечает клиентам даже ночью за секунду. Потеря ночных заявок свелась к нулю, а конверсия заметно выросла.»',
      en: '“Our AI sales assistant on Instagram and Telegram replies to clients in under a second — even overnight. We stopped losing late-night leads completely.”',
    },
  },
]

export const TestimonialsSection = memo(function TestimonialsSection() {
  const { locale } = useTranslations()

  const copy =
    locale === 'hy'
      ? {
          eyebrow: 'ՀԱՃԱԽՈՐԴՆԵՐԻ ԿԱՐԾԻՔՆԵՐԸ',
          title: 'Ինչ են ասում մեր',
          titleHighlight: 'գործընկերները',
          subtitle:
            'Իրական արձագանքներ բիզնեսներից, որոնց հետ կառուցել ենք կայքեր, օնլայն խանութներ և ավտոմատացման համակարգեր։',
        }
      : locale === 'ru'
        ? {
            eyebrow: 'ОТЗЫВЫ КЛИЕНТОВ',
            title: 'Что говорят наши',
            titleHighlight: 'партнёры',
            subtitle:
              'Реальные отзывы компаний, для которых мы создали сайты, интернет-магазины и системы автоматизации.',
          }
        : {
            eyebrow: 'CLIENT FEEDBACK',
            title: 'Trusted by',
            titleHighlight: 'growing businesses',
            subtitle:
              'Real words from founders and teams we have partnered with on websites, e-commerce, and business automation.',
          }

  return (
    <section
      id="testimonials"
      className="relative overflow-x-clip border-t border-white/10 bg-[#050812] py-20 sm:py-28"
    >
      <div className="site-container relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-1 font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#00e5ff] uppercase backdrop-blur-md sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </span>

          <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.5rem)] leading-[1.04] tracking-tight text-white uppercase">
            {copy.title}{' '}
            <span className="bg-gradient-to-r from-sky-200 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              {copy.titleHighlight}
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* 3-Column Dark Masonry Wall with Soft Bottom Vignette */}
        <div className="relative mt-12">
          <div className="columns-1 gap-5 space-y-5 md:columns-2 lg:columns-3">
            {TESTIMONIALS.map((item) => {
              const Icon = item.icon
              return (
                <article
                  key={item.id}
                  className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0f1f]/90 p-6 transition-all duration-300 hover:border-white/20"
                >
                  {/* Signature subtle bottom-right corner ambient glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full opacity-35 blur-[55px] transition-opacity duration-500 group-hover:opacity-60"
                    style={{
                      background: `radial-gradient(circle, rgba(${item.glowRgb}, 0.55) 0%, transparent 70%)`,
                    }}
                  />

                  {/* Top Brand Icon + Company Name + 5 Orange Stars */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]"
                        style={{ color: item.accent }}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-sm font-bold tracking-tight text-white/95">
                        {item.company}
                      </span>
                    </div>

                    <div
                      className="flex items-center gap-0.5"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-orange-400 text-orange-400 drop-shadow-[0_0_6px_rgba(251,146,60,0.45)]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="relative z-10 mt-5 text-[13.5px] leading-relaxed text-white/68 sm:text-sm">
                    {item.quote[locale]}
                  </p>

                  {/* Author Row */}
                  <div className="relative z-10 mt-6 flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono-tech text-[11px] font-bold text-white"
                      style={{
                        background: `linear-gradient(135deg, rgba(${item.glowRgb}, 0.35), rgba(15, 23, 42, 0.95))`,
                      }}
                    >
                      {item.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-heading text-xs font-bold text-white sm:text-[13px]">
                        {item.author[locale]}
                      </div>
                      <div className="truncate text-[11px] text-white/48">
                        {item.role[locale]}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Subtle bottom fade matching the editorial dark masonry reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050812] via-[#050812]/55 to-transparent"
          />
        </div>
      </div>
    </section>
  )
})

export default TestimonialsSection
