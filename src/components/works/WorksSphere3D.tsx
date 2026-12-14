import { memo, useEffect, useMemo, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { Video } from 'lucide-react'
import type { WorkProject } from '~/data/works'
import type { Locale } from '~/i18n/types'
import { extractDomain } from '~/lib/sitePreview'
import { SitePreviewImage } from './SitePreviewImage'

interface WorksSphere3DProps {
  projects: WorkProject[]
  locale: Locale
  loadingLabel: string
  onSelectProject: (project: WorkProject) => void
}

interface SphereSlot {
  key: string
  project: WorkProject
  thetaDeg: number
  phiDeg: number
}

/**
 * Immersive inside-the-sphere 3D orbital works gallery.
 * Tiles surround the viewer on the inner wall of a 360° 3D dome,
 * rotating gently with smooth pointer-drag orbit and momentum.
 */
export const WorksSphere3D = memo(function WorksSphere3D({
  projects,
  locale,
  loadingLabel,
  onSelectProject,
}: WorksSphere3DProps) {
  const worldRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  const rotRef = useRef({
    yaw: 0,
    pitch: 2,
    velYaw: 0.12,
    velPitch: 0,
    dragging: false,
    moved: false,
    lastX: 0,
    lastY: 0,
    hoveringCard: false,
  })

  // Strictly 1 unique card per project — no duplicates!
  const slots = useMemo<SphereSlot[]>(() => {
    const count = projects.length
    if (count === 0) return []
    return projects.map((project, i) => ({
      key: project.id,
      project,
      thetaDeg: (i * 360) / count,
      phiDeg: count <= 6 ? (i % 2 === 0 ? 10 : -10) : i % 3 === 0 ? 18 : i % 3 === 1 ? 0 : -18,
    }))
  }, [projects])

  useEffect(() => {
    let rafId = 0

    const tick = () => {
      const s = rotRef.current
      if (!s.dragging) {
        const targetAutoYaw = s.hoveringCard ? 0.02 : 0.13
        s.velYaw += (targetAutoYaw - s.velYaw) * 0.04
        s.velPitch *= 0.92
        s.yaw += s.velYaw
        s.pitch = Math.max(-24, Math.min(24, s.pitch + s.velPitch))
      }

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(0, 0, 220px) rotateX(${s.pitch.toFixed(2)}deg) rotateY(${s.yaw.toFixed(2)}deg)`
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const onPointerDown: React.PointerEventHandler<HTMLDivElement> = (e) => {
    if ((e.target as HTMLElement).closest('a')) return
    const s = rotRef.current
    s.dragging = true
    s.moved = false
    s.lastX = e.clientX
    s.lastY = e.clientY
    s.velYaw = 0
    s.velPitch = 0
  }

  const onPointerMove: React.PointerEventHandler<HTMLDivElement> = (e) => {
    const s = rotRef.current
    if (!s.dragging) return
    const dx = e.clientX - s.lastX
    const dy = e.clientY - s.lastY
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) s.moved = true
    s.lastX = e.clientX
    s.lastY = e.clientY
    s.velYaw = -dx * 0.18
    s.velPitch = dy * 0.14
    s.yaw += s.velYaw
    s.pitch = Math.max(-26, Math.min(26, s.pitch + s.velPitch))
  }

  const endDrag = () => {
    rotRef.current.dragging = false
  }

  const copy =
    locale === 'hy'
      ? {
          eyebrow: 'Կառուցենք նաև ձերը',
          ctaTitle: 'Պատվիրել զանգ',
          ctaSub: 'Մեկ զանգ՝ հստակ հաջորդ քայլ',
        }
      : locale === 'ru'
        ? {
            eyebrow: 'Создадим и ваш проект',
            ctaTitle: 'Заказать звонок',
            ctaSub: 'Один звонок — чёткий план действий',
          }
        : {
            eyebrow: "Let's build yours",
            ctaTitle: 'Book a call',
            ctaSub: 'One call, a clear next step',
          }

  return (
    <div
      ref={stageRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      className="relative flex h-[calc(100vh-1rem)] min-h-[640px] w-full cursor-grab items-center justify-center overflow-hidden bg-[#091022] select-none active:cursor-grabbing"
      style={{
        perspective: '920px',
        touchAction: 'pan-y',
        backgroundImage: [
          'radial-gradient(ellipse 62% 52% at 50% 46%, rgba(59,158,255, 0.16) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 74%)',
          'radial-gradient(ellipse 56% 48% at 12% 15%, rgba(37, 99, 235, 0.22) 0%, transparent 65%)',
          'radial-gradient(ellipse 52% 45% at 88% 18%, rgba(59,158,255, 0.16) 0%, transparent 62%)',
          'radial-gradient(ellipse 54% 48% at 22% 88%, rgba(37, 99, 235, 0.15) 0%, transparent 65%)',
          'radial-gradient(ellipse 50% 42% at 82% 86%, rgba(59,158,255, 0.14) 0%, transparent 65%)',
          'linear-gradient(160deg, #0d162e 0%, #080e1f 50%, #0b142a 100%)',
        ].join(', '),
      }}
    >
      {/* Subtle luminous dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(147, 197, 253, 0.12) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Soft atmospheric edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 72% 70% at 50% 50%, transparent 34%, rgba(5, 9, 20, 0.5) 82%, rgba(5, 9, 20, 0.76) 100%)',
        }}
      />

      {/* 3D Inside-the-Sphere World */}
      <div
        ref={worldRef}
        className="relative h-0 w-0"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {slots.map((slot) => {
          const domain = extractDomain(slot.project.url)
          return (
            <button
              key={slot.key}
              type="button"
              onMouseEnter={() => {
                rotRef.current.hoveringCard = true
              }}
              onMouseLeave={() => {
                rotRef.current.hoveringCard = false
              }}
              onClick={() => {
                if (rotRef.current.moved) return
                onSelectProject(slot.project)
              }}
              style={{
                transform: `translate3d(-50%, -50%, 0) rotateY(${slot.thetaDeg}deg) rotateX(${slot.phiDeg}deg) translateZ(-460px)`,
                backfaceVisibility: 'hidden',
              }}
              className="group absolute top-0 left-0 aspect-[16/10] w-[210px] cursor-pointer overflow-hidden rounded-2xl border border-white/25 bg-[#121f3d] shadow-[0_24px_60px_rgba(9,16,38,0.58)] transition-[border-color,box-shadow] duration-300 hover:border-[#3b9eff]/90 hover:shadow-[0_0_45px_rgba(59,158,255,0.5)] min-[380px]:w-[260px] sm:w-[330px] lg:w-[370px]"
            >
              <SitePreviewImage
                url={slot.project.url}
                title={slot.project.title ?? domain}
                customImage={slot.project.image}
                accent={slot.project.accent}
                size="card"
                loadingLabel={loadingLabel}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.04]"
              />

              {/* Hover title strip */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between bg-gradient-to-t from-[#03060f]/95 via-[#03060f]/60 to-transparent px-3.5 pt-6 pb-2.5 opacity-85 transition-opacity group-hover:opacity-100">
                <span className="truncate font-heading text-xs font-bold text-white">
                  {slot.project.title}
                </span>
                <span className="font-mono-tech text-[10px] text-[#3b9eff]">
                  {domain}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Centered "Let's build yours" + Glossy White Pill CTA (matching Image 1) */}
      <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center">
        <p className="mb-3 font-heading text-sm font-semibold tracking-wide text-white/90 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-base">
          {copy.eyebrow}
        </p>

        <Link
          to="/contact"
          className="pointer-events-auto group inline-flex max-w-[calc(100vw-24px)] items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2.5 text-left text-[#070b16] shadow-[0_24px_70px_-10px_rgba(255,255,255,0.35),0_0_0_1px_rgba(255,255,255,0.4)] transition-all duration-300 hover:scale-[1.04] hover:bg-[#dbeafe] min-[380px]:gap-3.5 min-[380px]:py-2.5 min-[380px]:pr-6 min-[380px]:pl-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#070b16] ring-2 ring-[#3b9eff]/40 min-[380px]:h-11 min-[380px]:w-11">
            <img
              src="/myitsoft-logo-icon.png"
              alt="MyITSoft"
              className="h-6 w-6 object-contain min-[380px]:h-7 min-[380px]:w-7"
            />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 font-heading text-xs font-extrabold tracking-tight text-[#070b16] min-[380px]:gap-2 min-[380px]:text-sm sm:text-base">
              <span className="truncate">{copy.ctaTitle}</span>
              <Video className="h-3.5 w-3.5 shrink-0 text-[#2563eb] min-[380px]:h-4 min-[380px]:w-4" aria-hidden="true" />
            </div>
            <div className="truncate text-[10px] font-medium text-slate-500 min-[380px]:text-[11px] sm:text-xs">
              {copy.ctaSub}
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
})
