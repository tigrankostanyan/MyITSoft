/// <reference types="vite/client" />
import { lazy, Suspense, useEffect } from 'react'
import { HeadContent, Outlet, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { LazyNotFoundPage } from '~/components/shop/LazyNotFoundPage'
import { useUIStore } from '~/store/ui-store'
import '~/styles.css'

const CartToastContainer = lazy(() => import('~/components/shop/CartToast'))
const FloatingQuickContact = lazy(() => import('~/components/shop/FloatingQuickContact'))

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400..900&family=JetBrains+Mono:wght@400..700&family=Space+Grotesk:wght@500..700&display=swap'

const FONT_SWAP_SCRIPT =
  "(function(){var l=document.querySelectorAll('link[data-font-swap]');for(var i=0;i<l.length;i++){(function(n){var f=function(){n.media='all'};if(n.sheet){f()}else{n.addEventListener('load',f)}})(l[i])}})()"

const ORGANIZATION_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MyITSoft',
  url: 'https://myitsoft.com',
  logo: 'https://myitsoft.com/myitsoft-logo.png',
  email: 'MyITSoft@mail.ru',
  telephone: '+37455333525',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '15 Movses Khorenatsi St',
    addressLocality: 'Yerevan',
    addressCountry: 'AM',
  },
  sameAs: [
    'https://www.instagram.com/myitsoft/',
    'https://www.youtube.com/@MyITSoft',
    'https://t.me/+37455333525',
  ],
})

function CartToastPortal() {
  const hasToasts = useUIStore((s) => s.toasts.length > 0)
  if (!hasToasts) return null
  return (
    <Suspense fallback={null}>
      <CartToastContainer />
    </Suspense>
  )
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      { title: 'MyITSoft — Web Platforms, CRM/ERP & AI Automation | Armenia' },
      {
        name: 'description',
        content:
          'MyITSoft engineers high-performance web platforms, CRM/ERP business automation, AI sales assistants, Telegram bots, and Cloud solutions in Armenia.',
      },
      { name: 'theme-color', content: '#070b16' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'MyITSoft' },
      {
        property: 'og:title',
        content: 'MyITSoft — Web Platforms, CRM/ERP & AI Automation',
      },
      {
        property: 'og:description',
        content:
          'Custom web platforms, business automation, 1C/CRM integrations, and 24/7 AI assistants engineered in Yerevan, Armenia.',
      },
      { property: 'og:url', content: 'https://myitsoft.com' },
      { property: 'og:image', content: 'https://myitsoft.com/images/hero/showcase-engineering.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'MyITSoft — Web Platforms, CRM/ERP & AI Automation',
      },
      {
        name: 'twitter:description',
        content:
          'Custom web platforms, CRM/ERP automation, and AI sales assistants in Armenia.',
      },
      { name: 'twitter:image', content: 'https://myitsoft.com/images/hero/showcase-engineering.jpg' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/myitsoft-logo-icon.png' },
      { rel: 'canonical', href: 'https://myitsoft.com' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: GOOGLE_FONTS_URL,
        media: 'print',
        'data-font-swap': '',
      },
    ],
  }),
  component: RootLayout,
  notFoundComponent: LazyNotFoundPage,
})

function RootLayout() {
  const locale = useUIStore((s) => s.locale)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  useEffect(() => {
    useUIStore.getState().hydrateLocale()

    const fontLinks = document.querySelectorAll<HTMLLinkElement>('link[data-font-swap]')
    const cleanups: (() => void)[] = []
    for (const link of fontLinks) {
      if (link.sheet) {
        link.media = 'all'
      } else {
        const onLoad = () => {
          link.media = 'all'
        }
        link.addEventListener('load', onLoad, { once: true })
        cleanups.push(() => link.removeEventListener('load', onLoad))
      }
    }

    const resetHorizontal = () => {
      if (window.scrollX !== 0) {
        window.scrollTo(0, window.scrollY)
        document.documentElement.scrollLeft = 0
        document.body.scrollLeft = 0
      }
    }
    window.addEventListener('resize', resetHorizontal, { passive: true })
    return () => {
      for (const off of cleanups) off()
      window.removeEventListener('resize', resetHorizontal)
    }
  }, [])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale
    }
  }, [locale])

  return (
    <html lang={locale} className="dark overflow-x-clip">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORGANIZATION_JSON_LD }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: FONT_SWAP_SCRIPT }}
        />
        <noscript>
          <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
        </noscript>
      </head>
      <body className="bg-[#0d1220] text-white antialiased selection:bg-[#2563eb] selection:text-white overflow-x-clip">
        <div key={pathname} className="page-transition-enter">
          <Outlet />
        </div>
        <Suspense fallback={null}>
          <FloatingQuickContact />
        </Suspense>
        <CartToastPortal />
        <Scripts />
      </body>
    </html>
  )
}
