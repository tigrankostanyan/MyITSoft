import type { Locale } from '~/i18n/types'

export type WorkCategory = 'websites' | 'ecommerce' | 'platforms' | 'automation'

export interface WorkProject {
  id: string
  /** Website URL — preview screenshot, favicon & domain are generated automatically from this link. */
  url: string
  /** Optional display title; if omitted, auto-derived from the URL domain. */
  title?: string
  category: WorkCategory
  year?: string
  featured?: boolean
  /** Optional hex accent color used for subtle ambient hover glow. */
  accent?: string
  tags?: string[]
  /** Optional manual image path/URL override. Leave undefined to auto-capture from `url`. */
  image?: string
  /** Key measurable outcome shown on case study cards. */
  metric?: Partial<Record<Locale, string>>
  /** Optional localized descriptions. */
  description?: Partial<Record<Locale, string>>
}

/**
 * Portfolio projects list.
 * Each project automatically renders its live desktop screenshot, favicon, and domain
 * from `url` via SitePreviewImage unless a local `image` override is provided.
 */
export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'mg-drive',
    url: 'https://mg-drive.com/',
    title: 'MG-Drive',
    category: 'platforms',
    year: '2025',
    featured: true,
    accent: '#38bdf8',
    tags: ['Education Platform', 'Online Tests', 'Booking'],
    metric: {
      hy: 'Օնլայն թեստեր և ուսուցում',
      ru: 'Онлайн-тесты и обучение',
      en: 'Online Tests & Learning',
    },
    description: {
      hy: 'Պրոֆեսիոնալ ավտոդպրոցի թվային հարթակ՝ տեսական և գործնական դասընթացների գրանցմամբ և վարորդական քննությունների առցանց թեստավորման համակարգով։',
      ru: 'Цифровая платформа автошколы с записью на теоретические и практические занятия и системой онлайн-тестирования для подготовки к экзаменам.',
      en: 'Modern driving school web platform featuring course enrollment and interactive online exam preparation tests.',
    },
  },
  {
    id: 'osteos',
    url: 'https://osteos.am/',
    title: 'Osteos',
    category: 'websites',
    year: '2025',
    featured: true,
    accent: '#22d3ee',
    tags: ['Medical Clinic', 'Online Booking', 'UI/UX'],
    metric: {
      hy: 'Արագ օնլայն գրանցում',
      ru: 'Быстрая онлайн-запись',
      en: 'Fast Online Booking',
    },
    description: {
      hy: 'Օստեոպաթիայի և վերականգնողական կենտրոնի ժամանակակից կայք՝ ծառայությունների հստակ ներկայացմամբ, մասնագետների էջերով և հարմարավետ առցանց գրանցմամբ։',
      ru: 'Современный сайт центра остеопатии и восстановления с понятной структурой услуг, профилями специалистов и удобной онлайн-записью.',
      en: 'Clean medical & osteopathy center website designed for trust, clear service discovery, and effortless patient appointment booking.',
    },
  },
  {
    id: 'savaa',
    url: 'https://www.savaa.am/',
    title: 'SAVAA',
    category: 'ecommerce',
    year: '2025',
    featured: true,
    accent: '#818cf8',
    tags: ['E-Commerce', 'Multi-Language', 'Catalog'],
    metric: {
      hy: 'Եռալեզու օնլայն խանութ',
      ru: 'Трёхъязычный магазин',
      en: 'Trilingual E-Commerce',
    },
    description: {
      hy: 'Շինանյութերի և Knauf արտադրանքի եռալեզու օնլայն խանութ՝ հարմարավետ կատալոգով, արագ որոնմամբ և պատվերների կառավարման համակարգով։',
      ru: 'Трёхъязычный интернет-магазин строительных материалов и продукции Knauf с удобным каталогом, быстрым поиском и управлением заказами.',
      en: 'Trilingual construction materials and Knauf supply e-commerce storefront with structured catalog filtering and fast ordering.',
    },
  },
  {
    id: 'plusminus',
    url: 'https://plusminus.am/',
    title: 'Plus-Minus',
    category: 'ecommerce',
    year: '2025',
    featured: true,
    accent: '#00e5ff',
    tags: ['Online Supermarket', 'Delivery', 'Mobile-First'],
    metric: {
      hy: 'Արագ առաքում · 09:00–23:00',
      ru: 'Быстрая доставка · 09:00–23:00',
      en: 'Rapid Delivery · 09:00–23:00',
    },
    description: {
      hy: 'Օնլայն սուպերմարկետի հարթակ՝ թարմ մթերքների լայն տեսականիով, հարմարավետ զամբյուղով և արագ առաքման համակարգով։',
      ru: 'Платформа онлайн-супермаркета со свежими продуктами, удобной корзиной и быстрой доставкой по городу и ближайшим общинам.',
      en: 'Full-featured online grocery supermarket platform built for mobile-first shopping, fresh produce browsing, and rapid local delivery.',
    },
  },
  {
    id: 'deamandine',
    url: 'https://deamandine.com/',
    title: 'DeAmandine',
    category: 'websites',
    year: '2025',
    featured: true,
    accent: '#f59e0b',
    tags: ['Fine Dining', 'Belgium', 'Table Booking'],
    metric: {
      hy: 'Օնլայն ամրագրում · Բելգիա',
      ru: 'Онлайн-бронирование · Бельгия',
      en: 'Online Reservations · Belgium',
    },
    description: {
      hy: 'Բելգիայի Օստենդե քաղաքի պրեմիում ծովամթերքի ռեստորանի կայք՝ նրբաճաշակ դիզայնով, մենյուի ցուցադրությամբ և սեղանների առցանց ամրագրմամբ։',
      ru: 'Премиальный сайт ресторана морепродуктов в Остенде (Бельгия) с элегантным дизайном, меню и онлайн-бронированием столиков.',
      en: 'Bespoke website for a fine seafood restaurant in Oostende, Belgium, featuring curated menus, chef specials, and online table reservations.',
    },
  },
]
