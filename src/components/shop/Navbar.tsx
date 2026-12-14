import { memo, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { Mail } from 'lucide-react'
import { getCachedScrollY, getStableViewportWidth } from '~/lib/scroll-math'
import { useTranslations } from '~/store/ui-store'
import { LanguageSwitcher } from './LanguageSwitcher'
import { NavbarBrand } from './NavbarBrand'
import { MobileBottomNav } from './MobileBottomNav'

interface NavbarProps {
  onJumpTo?: (id: string) => void
  activePage?: 'home' | 'shop' | 'works'
  onSearchClick?: () => void
  onWishlistClick?: () => void
}

export const Navbar = memo(function Navbar({
  onJumpTo,
  activePage = 'home',
  onSearchClick,
  onWishlistClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<'hero' | 'shop' | 'services' | 'faq'>('hero')
  const scrolledRef = useRef(false)
  const { t } = useTranslations()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => {
      if (getStableViewportWidth() < 576) return
      const y = getCachedScrollY()
      const next = y > 32
      if (next !== scrolledRef.current) {
        scrolledRef.current = next
        setScrolled(next)
      }

      if (activePage === 'home') {
        const probe = y + window.innerHeight * 0.35
        const faqEl = document.getElementById('faq')
        const servicesEl = document.getElementById('services')
        const shopEl = document.getElementById('shop')
        if (faqEl && probe >= faqEl.offsetTop) {
          setActiveSection('faq')
        } else if (servicesEl && probe >= servicesEl.offsetTop) {
          setActiveSection('services')
        } else if (shopEl && probe >= shopEl.offsetTop) {
          setActiveSection('shop')
        } else {
          setActiveSection('hero')
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [activePage])

  const handleSectionJump = (targetId: 'hero' | 'shop' | 'services' | 'faq') => {
    setActiveSection(targetId)
    if (activePage === 'home' && onJumpTo) {
      onJumpTo(targetId)
      return
    }
    void navigate({ to: '/' }).then(() => {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
      }, 260)
    })
  }

  const activePillClass =
    'border-white/22 bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_6px_18px_-4px_rgba(0,0,0,0.55)]'
  const idlePillClass =
    'border-transparent bg-transparent text-white/68 hover:bg-white/[0.05] hover:text-white'

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 w-full max-w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'py-0 min-[576px]:py-2.5 sm:py-3'
            : 'py-0 min-[576px]:py-4 sm:py-5'
        }`}
      >
        <div
          className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[576px]:mx-auto min-[576px]:px-4 sm:px-8 lg:px-10 ${
            scrolled ? 'min-[576px]:max-w-[1440px]' : 'min-[576px]:max-w-[1600px]'
          }`}
        >
          <nav
            aria-label={t.navbar.mainNavAria}
            className={`relative flex min-h-[62px] items-center justify-between gap-3 px-4 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[576px]:min-h-0 min-[576px]:px-5 sm:px-7 ${
              scrolled
                ? 'min-[576px]:rounded-[28px] min-[576px]:py-2.5'
                : 'min-[576px]:rounded-[24px] min-[576px]:py-3.5'
            }`}
          >
            {/* Substantial rounded dark-glass shell */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 border-b backdrop-blur-xl backdrop-saturate-150 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-[576px]:border ${
                scrolled
                  ? 'border-white/16 bg-[#070b17]/88 shadow-[0_22px_54px_-14px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.16)] min-[576px]:rounded-[28px]'
                  : 'border-white/10 bg-[#080d1b]/68 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] min-[576px]:rounded-[24px]'
              }`}
            >
              <div className="absolute inset-x-12 top-0 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent min-[576px]:block" />
              <div className="absolute inset-x-20 bottom-0 hidden h-px bg-gradient-to-r from-transparent via-[#38bdf8]/35 to-transparent min-[576px]:block" />
            </div>

            {/* Left: Brand */}
            <div className="relative z-10 flex items-center">
              {activePage === 'home' && onJumpTo ? (
                <button
                  type="button"
                  onClick={() => handleSectionJump('hero')}
                  className="group flex items-center gap-2.5 rounded-full p-0 transition hover:opacity-90 sm:gap-3 cursor-pointer"
                >
                  <span className="sm:hidden">
                    <NavbarBrand compact />
                  </span>
                  <span className="hidden items-center gap-3 sm:flex">
                    <NavbarBrand />
                  </span>
                  <span className="sr-only"> — {t.navbar.backToTopAria}</span>
                </button>
              ) : (
                <Link
                  to="/"
                  className="group flex items-center gap-2.5 rounded-full p-0 transition hover:opacity-90 sm:gap-3"
                >
                  <span className="sm:hidden">
                    <NavbarBrand compact />
                  </span>
                  <span className="hidden items-center gap-3 sm:flex">
                    <NavbarBrand />
                  </span>
                  <span className="sr-only"> — {t.navbar.homeAria}</span>
                </Link>
              )}
            </div>

            {/* Center: Nested Glass Pill Tray with Raised Glossy Active Capsule */}
            <div className="relative z-10 hidden items-center gap-1 rounded-full border border-white/[0.09] bg-white/[0.03] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex">
              <button
                type="button"
                onClick={() => handleSectionJump('hero')}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePage === 'home' && activeSection === 'hero'
                    ? activePillClass
                    : idlePillClass
                }`}
              >
                {t.footer.navLinks.home}
              </button>

              <button
                type="button"
                onClick={() => handleSectionJump('shop')}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePage === 'home' && activeSection === 'shop'
                    ? activePillClass
                    : idlePillClass
                }`}
              >
                {t.footer.navLinks.solutions}
              </button>

              <button
                type="button"
                onClick={() => handleSectionJump('services')}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePage === 'home' && activeSection === 'services'
                    ? activePillClass
                    : idlePillClass
                }`}
              >
                {t.footer.navLinks.services}
              </button>

              <Link
                to="/works"
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                  activePage === 'works' ? activePillClass : idlePillClass
                }`}
              >
                {t.navbar.works}
              </Link>

              <button
                type="button"
                onClick={() => handleSectionJump('faq')}
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  activePage === 'home' && activeSection === 'faq'
                    ? activePillClass
                    : idlePillClass
                }`}
              >
                {t.footer.navLinks.faq}
              </button>

              <Link
                to="/contact"
                className={`rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 ${
                  activePage === 'shop' ? activePillClass : idlePillClass
                }`}
              >
                {t.navbar.contact}
              </Link>
            </div>

            {/* Right: Language + Raised Glossy Contact Pill */}
            <div className="relative z-10 flex items-center gap-2 sm:gap-2.5">
              <LanguageSwitcher />

              <Link
                to="/works"
                className={`hidden items-center rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 min-[576px]:flex lg:hidden ${
                  activePage === 'works'
                    ? activePillClass
                    : 'border-white/14 bg-white/[0.05] text-white/85 hover:border-white/28 hover:text-white'
                }`}
              >
                {t.navbar.works}
              </Link>

              <Link
                to="/contact"
                className={`group hidden items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-semibold tracking-wide transition-all duration-300 min-[576px]:flex ${
                  activePage === 'shop'
                    ? 'border-[#38bdf8]/60 bg-[#38bdf8]/20 text-white shadow-[0_0_24px_-4px_rgba(56,189,248,0.55)]'
                    : 'border-white/22 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_22px_-6px_rgba(0,0,0,0.55)] hover:border-white hover:bg-white hover:text-[#081024]'
                }`}
              >
                <Mail
                  className="h-3.5 w-3.5 text-[#38bdf8] transition-colors duration-300 group-hover:text-[#081024]"
                  aria-hidden="true"
                />
                <span>{t.navbar.contact}</span>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <MobileBottomNav
        activePage={activePage}
        onJumpTo={onJumpTo}
        onSearchClick={onSearchClick}
        onWishlistClick={onWishlistClick}
      />
    </>
  )
})
