import { memo, useEffect, useRef } from 'react'
import { Sparkles } from 'lucide-react'
import { useTranslations } from '~/store/ui-store'

interface PartnerPuckSpec {
  id: string
  label: string
  hyLabel?: string
  sub: string
  bgTop: string
  bgBottom: string
  rimColor: string
  textColor: string
  sizeScale: number
}

const PARTNER_PUCKS: PartnerPuckSpec[] = [
  {
    id: 'idram',
    label: 'Idram',
    sub: 'PAYMENTS',
    bgTop: '#4a1506',
    bgBottom: '#1f0803',
    rimColor: '#ff6b35',
    textColor: '#ffedd5',
    sizeScale: 1.04,
  },
  {
    id: 'inecobank',
    label: 'Inecobank',
    sub: 'BANKING',
    bgTop: '#06332f',
    bgBottom: '#031715',
    rimColor: '#14b8a6',
    textColor: '#ccfbf1',
    sizeScale: 1.02,
  },
  {
    id: 'ergy',
    label: 'ERGY',
    sub: 'ELECTRONICS',
    bgTop: '#431a07',
    bgBottom: '#1c0b04',
    rimColor: '#fb923c',
    textColor: '#ffedd5',
    sizeScale: 0.98,
  },
  {
    id: 'friendly',
    label: 'Friendly',
    sub: 'CONSULTING',
    bgTop: '#063326',
    bgBottom: '#031711',
    rimColor: '#10b981',
    textColor: '#d1fae5',
    sizeScale: 1.0,
  },
  {
    id: 'nork',
    label: 'Nork Tech',
    sub: 'TECH CENTER',
    bgTop: '#083344',
    bgBottom: '#04161f',
    rimColor: '#06b6d4',
    textColor: '#cffafe',
    sizeScale: 1.03,
  },
  {
    id: 'ework',
    label: 'e-work.am',
    sub: 'PLATFORM',
    bgTop: '#0c2a54',
    bgBottom: '#061329',
    rimColor: '#38bdf8',
    textColor: '#e0f2fe',
    sizeScale: 0.98,
  },
  {
    id: 'eurasia',
    label: 'Eurasia Univ.',
    sub: 'EDUCATION',
    bgTop: '#450a1e',
    bgBottom: '#1e050e',
    rimColor: '#fb7185',
    textColor: '#ffe4e6',
    sizeScale: 1.01,
  },
  {
    id: 'mexc',
    label: 'MEXC',
    sub: 'GLOBAL',
    bgTop: '#102460',
    bgBottom: '#071130',
    rimColor: '#60a5fa',
    textColor: '#dbeafe',
    sizeScale: 1.02,
  },
  {
    id: 'addax',
    label: 'Addax.am',
    sub: 'COMMERCE',
    bgTop: '#2e1054',
    bgBottom: '#150729',
    rimColor: '#c084fc',
    textColor: '#f3e8ff',
    sizeScale: 1.0,
  },
  {
    id: 'ameria',
    label: 'Ameriabank',
    sub: 'BANKING',
    bgTop: '#1f3608',
    bgBottom: '#0e1904',
    rimColor: '#a3e635',
    textColor: '#ecfccb',
    sizeScale: 1.02,
  },
  {
    id: 'idbank',
    label: 'IDBank',
    sub: 'FINTECH',
    bgTop: '#4a121b',
    bgBottom: '#21070b',
    rimColor: '#f97316',
    textColor: '#ffedd5',
    sizeScale: 1.0,
  },
  {
    id: 'binance',
    label: 'Binance',
    sub: 'BUSINESS',
    bgTop: '#422c06',
    bgBottom: '#1d1303',
    rimColor: '#f59e0b',
    textColor: '#fef3c7',
    sizeScale: 1.05,
  },
]

interface PhysicsBody {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  angle: number
  angVel: number
  spawned: boolean
  spawnAt: number
}

function createPuckFaceTexture(
  THREE: typeof import('three'),
  spec: PartnerPuckSpec,
  useArmenian: boolean,
) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const cx = size / 2
  const cy = size / 2
  const r = size / 2 - 4

  // Rich jewel-toned radial face gradient
  const grad = ctx.createRadialGradient(cx * 0.7, cy * 0.62, 18, cx, cy, r)
  grad.addColorStop(0, spec.bgTop)
  grad.addColorStop(1, spec.bgBottom)
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.fill()

  // Glossy specular sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, size * 0.52)
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)')
  sheen.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = sheen
  ctx.beginPath()
  ctx.arc(cx, cy, r - 12, Math.PI * 1.12, Math.PI * 1.88)
  ctx.fill()

  // Vibrant colored neon outer ring
  ctx.strokeStyle = spec.rimColor
  ctx.lineWidth = 13
  ctx.globalAlpha = 0.92
  ctx.beginPath()
  ctx.arc(cx, cy, r - 11, 0, Math.PI * 2)
  ctx.stroke()

  // Subtle inner hairline ring
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'
  ctx.lineWidth = 2.5
  ctx.globalAlpha = 1
  ctx.beginPath()
  ctx.arc(cx, cy, r - 30, 0, Math.PI * 2)
  ctx.stroke()

  // Rotate text +90deg so Three.js CylinderGeometry top cap displays horizontally upright!
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(Math.PI / 2)

  ctx.fillStyle = spec.rimColor
  ctx.beginPath()
  ctx.arc(0, -64, 8.5, 0, Math.PI * 2)
  ctx.fill()

  const displayLabel = useArmenian && spec.hyLabel ? spec.hyLabel : spec.label
  ctx.fillStyle = spec.textColor
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const fontSize =
    displayLabel.length > 11 ? 46 : displayLabel.length > 8 ? 54 : 64
  ctx.font = `800 ${fontSize}px "Space Grotesk", "Inter", system-ui, sans-serif`
  ctx.fillText(displayLabel, 0, 2)

  ctx.fillStyle = spec.rimColor
  ctx.globalAlpha = 0.92
  ctx.font = '700 22px "JetBrains Mono", monospace'
  ctx.fillText(spec.sub, 0, 64)
  ctx.restore()

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

/**
 * Interactive Three.js "Who we work with" showcase with real rolling/stacking physics.
 * Every time the user scrolls into the section, all 11 colorful 3D partner pucks
 * roll in from the right, tumble over each other, and pile up naturally.
 * Scrolling away resets them so returning replays the cascade fresh!
 */
export const WhoWeWorkWithSection = memo(function WhoWeWorkWithSection() {
  const { locale } = useTranslations()
  const sectionRef = useRef<HTMLElement>(null)
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    const section = sectionRef.current
    if (!mount || !section) return

    let disposed = false
    let rafId = 0
    let cleanupFn: (() => void) | null = null

    void import('three').then((THREE) => {
      if (disposed || !mount) return

      const getSize = () => ({
        w: Math.max(320, mount.clientWidth),
        h: Math.max(460, mount.clientHeight),
      })

      let { w, h } = getSize()

      const scene = new THREE.Scene()
      const camera = new THREE.OrthographicCamera(
        -w / 2,
        w / 2,
        h / 2,
        -h / 2,
        1,
        1000,
      )
      camera.position.set(0, 0, 420)

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h)
      mount.innerHTML = ''
      mount.appendChild(renderer.domElement)

      scene.add(new THREE.AmbientLight(0xffffff, 1.45))
      const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.35)
      keyLight.position.set(220, 320, 420)
      scene.add(keyLight)
      const rimLight = new THREE.DirectionalLight(0xc084fc, 0.85)
      rimLight.position.set(-280, -140, 260)
      scene.add(rimLight)

      const isCompact = w < 640
      const baseRadius = isCompact ? 46 : w < 1024 ? 62 : Math.min(78, w * 0.058)
      const depth = 20

      const geometries: import('three').BufferGeometry[] = []
      const materials: import('three').Material[] = []
      const textures: import('three').Texture[] = []
      const meshes: import('three').Mesh[] = []
      const bodies: PhysicsBody[] = []

      const useArmenian = locale === 'hy'

      PARTNER_PUCKS.forEach((spec, idx) => {
        const radius = baseRadius * spec.sizeScale
        const geo = new THREE.CylinderGeometry(radius, radius, depth, 52)
        geometries.push(geo)

        const sideMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(spec.rimColor),
          metalness: 0.62,
          roughness: 0.25,
          emissive: new THREE.Color(spec.rimColor),
          emissiveIntensity: 0.24,
        })
        const faceTex = createPuckFaceTexture(THREE, spec, useArmenian)
        if (faceTex) textures.push(faceTex)

        const topMat = new THREE.MeshStandardMaterial({
          map: faceTex ?? undefined,
          metalness: 0.14,
          roughness: 0.34,
        })
        const bottomMat = new THREE.MeshStandardMaterial({
          color: 0x070d1e,
          metalness: 0.4,
          roughness: 0.5,
        })
        materials.push(sideMat, topMat, bottomMat)

        const mesh = new THREE.Mesh(geo, [sideMat, topMat, bottomMat])
        mesh.rotation.x = Math.PI / 2
        mesh.position.set(w / 2 + radius * 3, h / 2, idx * 0.35)
        mesh.visible = false
        scene.add(mesh)
        meshes.push(mesh)

        bodies.push({
          x: w / 2 + radius * 1.4,
          y: h * 0.22,
          vx: 0,
          vy: 0,
          r: radius,
          angle: 0,
          angVel: 0,
          spawned: false,
          spawnAt: idx * 0.12,
        })
      })

      let active = false
      let elapsed = 0
      let lastTime = performance.now()
      const pointer = { x: 0, y: 0, active: false }

      const resetBodies = () => {
        active = false
        elapsed = 0
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i]
          b.spawned = false
          b.x = w / 2 + b.r * 2
          b.y = h * 0.22 + (i % 3) * (b.r * 1.1)
          b.vx = 0
          b.vy = 0
          b.angle = 0
          b.angVel = 0
          meshes[i].visible = false
          meshes[i].position.set(b.x, b.y, i * 0.35)
        }
        renderer.render(scene, camera)
      }

      const startCascade = () => {
        if (active) return
        active = true
        elapsed = 0
        lastTime = performance.now()
      }

      // Auto-play on enter, auto-reset when scrolled completely out of view so it replays fresh every time!
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (!entry) return
          if (entry.isIntersecting) {
            startCascade()
          } else {
            resetBodies()
          }
        },
        { threshold: [0, 0.18] },
      )
      io.observe(section)

      const onPointerMove = (e: PointerEvent) => {
        const rect = mount.getBoundingClientRect()
        pointer.x = e.clientX - rect.left - w / 2
        pointer.y = -(e.clientY - rect.top - h / 2)
        pointer.active = true
      }
      const onPointerLeave = () => {
        pointer.active = false
      }
      mount.addEventListener('pointermove', onPointerMove, { passive: true })
      mount.addEventListener('pointerleave', onPointerLeave, { passive: true })

      const onResize = () => {
        const next = getSize()
        w = next.w
        h = next.h
        camera.left = -w / 2
        camera.right = w / 2
        camera.top = h / 2
        camera.bottom = -h / 2
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
      window.addEventListener('resize', onResize, { passive: true })

      const GRAVITY = -1420
      const RESTITUTION = 0.38
      const FLOOR_FRICTION = 0.985

      const stepPhysics = (dt: number) => {
        if (!active) return
        elapsed += dt

        const halfW = w / 2
        const halfH = h / 2
        const floorY = -halfH + 14

        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i]
          if (!b.spawned && elapsed >= b.spawnAt) {
            b.spawned = true
            b.x = halfW + b.r * 0.95
            b.y = halfH * (0.14 + (i % 3) * 0.28)
            b.vx = -(480 + (i % 4) * 155)
            b.vy = -80 - (i % 3) * 55
            b.angVel = -b.vx / b.r
            meshes[i].visible = true
          }
        }

        const substeps = 3
        const subDt = dt / substeps

        for (let s = 0; s < substeps; s++) {
          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i]
            if (!b.spawned) continue

            b.vy += GRAVITY * subDt

            if (pointer.active) {
              const dx = b.x - pointer.x
              const dy = b.y - pointer.y
              const distSq = dx * dx + dy * dy
              const minDist = b.r + 58
              if (distSq > 1 && distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq)
                const push = ((minDist - dist) / minDist) * 1200 * subDt
                b.vx += (dx / dist) * push
                b.vy += (dy / dist) * push
              }
            }

            b.x += b.vx * subDt
            b.y += b.vy * subDt
            b.angle += b.angVel * subDt

            if (b.y - b.r < floorY) {
              b.y = floorY + b.r
              if (b.vy < 0) b.vy = -b.vy * RESTITUTION
              b.vx *= FLOOR_FRICTION
              b.angVel = -b.vx / b.r
            }

            if (b.x - b.r < -halfW + 10) {
              b.x = -halfW + 10 + b.r
              if (b.vx < 0) b.vx = -b.vx * 0.45
            }

            if (b.x + b.r > halfW - 10 && b.vx > 0) {
              b.x = halfW - 10 - b.r
              b.vx = -b.vx * 0.45
            }
          }

          for (let i = 0; i < bodies.length; i++) {
            const a = bodies[i]
            if (!a.spawned) continue
            for (let j = i + 1; j < bodies.length; j++) {
              const b = bodies[j]
              if (!b.spawned) continue

              const dx = b.x - a.x
              const dy = b.y - a.y
              const minDist = a.r + b.r + 2
              const distSq = dx * dx + dy * dy

              if (distSq > 0.0001 && distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq)
                const nx = dx / dist
                const ny = dy / dist
                const overlap = (minDist - dist) * 0.52

                a.x -= nx * overlap
                a.y -= ny * overlap
                b.x += nx * overlap
                b.y += ny * overlap

                const rvx = b.vx - a.vx
                const rvy = b.vy - a.vy
                const velAlongNormal = rvx * nx + rvy * ny

                if (velAlongNormal < 0) {
                  const impulse = -(1 + RESTITUTION) * velAlongNormal * 0.5
                  a.vx -= impulse * nx
                  a.vy -= impulse * ny
                  b.vx += impulse * nx
                  b.vy += impulse * ny

                  a.angVel = (-a.vx / a.r) * 0.85
                  b.angVel = (-b.vx / b.r) * 0.85
                }
              }
            }
          }
        }

        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i]
          if (!b.spawned) continue
          const m = meshes[i]
          m.position.x = b.x
          m.position.y = b.y
          m.rotation.y = b.angle
        }
      }

      const animate = (now: number) => {
        if (disposed) return
        const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000))
        lastTime = now
        if (active) {
          stepPhysics(dt)
          renderer.render(scene, camera)
        }
        rafId = requestAnimationFrame(animate)
      }

      rafId = requestAnimationFrame(animate)

      cleanupFn = () => {
        io.disconnect()
        window.removeEventListener('resize', onResize)
        mount.removeEventListener('pointermove', onPointerMove)
        mount.removeEventListener('pointerleave', onPointerLeave)
        geometries.forEach((g) => g.dispose())
        materials.forEach((m) => m.dispose())
        textures.forEach((t) => t.dispose())
        renderer.dispose()
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement)
        }
      }
    })

    return () => {
      disposed = true
      if (rafId) cancelAnimationFrame(rafId)
      cleanupFn?.()
    }
  }, [locale])

  const copy =
    locale === 'hy'
      ? {
          eyebrow: 'ԳՈՐԾԸՆԿԵՐՆԵՐ ԵՎ ՀԱՃԱԽՈՐԴՆԵՐ',
          line1: 'Ում հետ ենք',
          line2: 'աշխատում',
        }
      : locale === 'ru'
        ? {
            eyebrow: 'ПАРТНЁРЫ И КЛИЕНТЫ',
            line1: 'С кем мы',
            line2: 'работаем',
          }
        : {
            eyebrow: 'PARTNERS & CLIENTS',
            line1: 'Who we',
            line2: 'work with',
          }

  return (
    <section
      ref={sectionRef}
      id="partners"
      className="relative overflow-hidden border-t border-white/10 bg-[#050812]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 52% at 50% 28%, rgba(37, 99, 235, 0.16) 0%, rgba(0, 229, 255, 0.05) 45%, transparent 72%)',
        }}
      />

      <div className="relative h-[540px] w-full sm:h-[600px] lg:h-[640px]">
        <div className="pointer-events-none absolute inset-x-0 top-10 z-20 flex flex-col items-center px-4 text-center sm:top-14">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-3.5 py-1 font-mono-tech text-[10px] font-bold tracking-[0.18em] text-[#00e5ff] uppercase backdrop-blur-md">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </span>

          <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[0.98] tracking-tight text-white">
            <span className="block">{copy.line1}</span>
            <span className="block bg-gradient-to-r from-sky-200 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
              {copy.line2}
            </span>
          </h2>
        </div>

        <div ref={mountRef} className="absolute inset-0 z-10 h-full w-full" />
      </div>
    </section>
  )
})

export default WhoWeWorkWithSection
