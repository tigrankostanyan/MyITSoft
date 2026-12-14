import { memo, useState } from 'react'
import { MessageCircle, Phone, Send, X } from 'lucide-react'
import { CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from '~/data/content'
import { useTranslations } from '~/store/ui-store'

const TELEGRAM_URL = 'https://t.me/+37455333525'
const WHATSAPP_URL = 'https://wa.me/37455333525'

/** Compact floating quick-contact widget for instant Telegram / WhatsApp / Phone outreach. */
export const FloatingQuickContact = memo(function FloatingQuickContact() {
  const { locale } = useTranslations()
  const [open, setOpen] = useState(false)

  const labels =
    locale === 'hy'
      ? {
          trigger: 'Արագ կապ',
          title: 'Գրեք մեզ հիմա',
          subtitle: 'Պատասխանում ենք 15 րոպեում',
          telegram: 'Գրել Telegram-ով',
          whatsapp: 'Գրել WhatsApp-ով',
          call: 'Զանգահարել',
        }
      : locale === 'ru'
        ? {
            trigger: 'Быстрая связь',
            title: 'Напишите нам сейчас',
            subtitle: 'Отвечаем в течение 15 минут',
            telegram: 'Написать в Telegram',
            whatsapp: 'Написать в WhatsApp',
            call: 'Позвонить',
          }
        : {
            trigger: 'Quick chat',
            title: 'Message us directly',
            subtitle: 'We typically reply within 15 min',
            telegram: 'Chat on Telegram',
            whatsapp: 'Chat on WhatsApp',
            call: 'Call directly',
          }

  return (
    <div className="fixed right-4 bottom-20 z-40 flex flex-col items-end gap-2.5 min-[576px]:right-6 min-[576px]:bottom-6">
      {open && (
        <div className="w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#0b1224]/95 p-3.5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-white/10">
            <div>
              <div className="font-heading text-sm font-bold text-white">
                {labels.title}
              </div>
              <div className="text-[11px] text-sky-200/70">{labels.subtitle}</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/70 transition hover:bg-white/20 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5">
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-xl border border-sky-400/20 bg-sky-500/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-sky-400/50 hover:bg-sky-500/20"
            >
              <Send className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <span>{labels.telegram}</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-emerald-400/50 hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{labels.whatsapp}</span>
            </a>

            <a
              href={`tel:${CONTACT_PHONE}`}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08]"
            >
              <span className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#00e5ff]" aria-hidden="true" />
                <span>{labels.call}</span>
              </span>
              <span className="font-mono-tech text-[10px] text-white/55 tabular-nums">
                {CONTACT_PHONE_DISPLAY.replace('+374 ', '')}
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={labels.trigger}
        className="group flex items-center gap-2.5 rounded-full border border-[#38bdf8]/45 bg-gradient-to-r from-[#0e1b38] to-[#132852] px-4 py-3 text-xs font-bold tracking-wide text-white shadow-[0_14px_38px_-8px_rgba(37,99,235,0.65)] backdrop-blur-md transition hover:scale-105 hover:border-[#00e5ff] cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00e5ff] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00e5ff]" />
        </span>
        <span className="hidden sm:inline">{labels.trigger}</span>
        {open ? (
          <X className="h-4 w-4 text-sky-200" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
        )}
      </button>
    </div>
  )
})
export default FloatingQuickContact
