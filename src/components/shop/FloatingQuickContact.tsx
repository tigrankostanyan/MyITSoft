import { memo, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from '~/data/content'
import { useTranslations } from '~/store/ui-store'

const TELEGRAM_URL = 'https://t.me/+37455333525'
const WHATSAPP_URL = 'https://wa.me/37455333525'

function TelegramBrandLogo() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#2aabee] to-[#229ed9] shadow-[0_6px_18px_-4px_rgba(34,158,217,0.65)]">
      <svg viewBox="0 0 24 24" className="h-5 w-5 -translate-x-[1px] fill-white" aria-hidden="true">
        <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434Z" />
      </svg>
    </span>
  )
}

function WhatsAppBrandLogo() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#25d366] to-[#1da851] shadow-[0_6px_18px_-4px_rgba(37,211,102,0.6)]">
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-white" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.461 3.477 1.336 4.992L2 22l5.18-1.359a9.926 9.926 0 0 0 4.851 1.258h.004c5.512 0 9.965-4.453 9.965-9.969 0-2.664-1.039-5.168-2.922-7.051A9.913 9.913 0 0 0 12.031 2Zm5.82 14.207c-.246.691-1.437 1.324-1.992 1.406-.508.074-1.168.105-1.883-.121-.434-.137-.992-.324-1.707-.633-3.004-1.297-4.965-4.32-5.113-4.52-.148-.199-1.219-1.621-1.219-3.094 0-1.473.77-2.195 1.043-2.496.273-.301.598-.375.797-.375.199 0 .398.004.574.012.184.008.43-.07.672.512.246.598.844 2.066.918 2.215.074.148.125.324.023.523-.098.199-.148.324-.297.496-.148.172-.312.387-.445.52-.148.148-.305.309-.133.605.176.301.777 1.281 1.668 2.074 1.145 1.02 2.113 1.336 2.41 1.484.301.148.473.125.648-.074.176-.199.746-.871.945-1.172.199-.297.398-.246.672-.148.273.098 1.742.82 2.039.969.301.148.5.223.574.348.074.125.074.723-.172 1.414Z" />
      </svg>
    </span>
  )
}

function PhoneBrandLogo() {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#3b9eff] to-[#2563eb] shadow-[0_6px_18px_-4px_rgba(37,99,235,0.65)]">
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-white" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
      </svg>
    </span>
  )
}

function ChatFabIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden="true">
      <path d="M12 3C6.477 3 2 6.805 2 11.5c0 2.09.888 4.004 2.36 5.483-.146 1.23-.67 2.473-1.456 3.397a.5.5 0 0 0 .383.822c1.825-.004 3.57-.582 4.864-1.498A11.35 11.35 0 0 0 12 20c5.523 0 10-3.805 10-8.5S17.523 3 12 3Zm-3.5 9.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3.5 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3.5 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  )
}

/** Floating circular quick-contact button with frosted-glass Telegram / WhatsApp / Call popover. */
export const FloatingQuickContact = memo(function FloatingQuickContact() {
  const { locale } = useTranslations()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const labels =
    locale === 'hy'
      ? {
          trigger: 'Արագ կապ',
          title: 'Գրեք մեզ հիմա',
          subtitle: 'Պատասխանում ենք 15 րոպեում',
          telegram: 'Telegram',
          telegramSub: 'Արագ նամակագրություն',
          whatsapp: 'WhatsApp',
          whatsappSub: 'Գրել ուղիղ չատով',
          call: 'Զանգահարել',
        }
      : locale === 'ru'
        ? {
            trigger: 'Быстрая связь',
            title: 'Напишите нам сейчас',
            subtitle: 'Отвечаем в течение 15 минут',
            telegram: 'Telegram',
            telegramSub: 'Быстрый ответ в чате',
            whatsapp: 'WhatsApp',
            whatsappSub: 'Написать напрямую',
            call: 'Позвонить',
          }
        : {
            trigger: 'Quick chat',
            title: 'Message us directly',
            subtitle: 'We typically reply within 15 min',
            telegram: 'Telegram',
            telegramSub: 'Fast direct chat',
            whatsapp: 'WhatsApp',
            whatsappSub: 'Message us anytime',
            call: 'Call directly',
          }

  return (
    <div
      ref={containerRef}
      className="fixed right-3 bottom-[94px] z-40 flex flex-col items-end gap-3 min-[576px]:right-6 min-[576px]:bottom-6"
    >
      {open && (
        <div className="relative w-[min(17.5rem,calc(100vw-24px))] overflow-hidden rounded-[26px] border border-white/20 bg-[#091228]/58 p-4 shadow-[0_28px_70px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-2xl backdrop-saturate-150">
          {/* Subtle top specular glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          <div className="flex items-start justify-between gap-2 pb-3 border-b border-white/12">
            <div>
              <div className="font-heading text-[15px] font-bold tracking-tight text-white">
                {labels.title}
              </div>
              <div className="mt-0.5 text-[11px] text-white/65">{labels.subtitle}</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/75 transition hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 transition-all duration-200 hover:border-white/22 hover:bg-white/[0.13]"
            >
              <TelegramBrandLogo />
              <div className="min-w-0">
                <div className="font-heading text-sm font-bold text-white">
                  {labels.telegram}
                </div>
                <div className="truncate text-[11px] text-white/60">
                  {labels.telegramSub}
                </div>
              </div>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 transition-all duration-200 hover:border-white/22 hover:bg-white/[0.13]"
            >
              <WhatsAppBrandLogo />
              <div className="min-w-0">
                <div className="font-heading text-sm font-bold text-white">
                  {labels.whatsapp}
                </div>
                <div className="truncate text-[11px] text-white/60">
                  {labels.whatsappSub}
                </div>
              </div>
            </a>

            <a
              href={`tel:${CONTACT_PHONE}`}
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 transition-all duration-200 hover:border-white/22 hover:bg-white/[0.13]"
            >
              <PhoneBrandLogo />
              <div className="min-w-0">
                <div className="font-heading text-sm font-bold text-white">
                  {labels.call}
                </div>
                <div className="truncate font-mono-tech text-[11px] text-white/65 tabular-nums">
                  {CONTACT_PHONE_DISPLAY}
                </div>
              </div>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={labels.trigger}
        className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-gradient-to-b from-[#3b9eff] to-[#2563eb] text-white shadow-[0_14px_38px_-6px_rgba(37,99,235,0.75),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-300 hover:scale-108 hover:brightness-110 active:scale-95 sm:h-[60px] sm:w-[60px] cursor-pointer"
      >
        {open ? (
          <X className="h-6 w-6 text-white" strokeWidth={2.4} aria-hidden="true" />
        ) : (
          <ChatFabIcon />
        )}
      </button>
    </div>
  )
})
export default FloatingQuickContact
