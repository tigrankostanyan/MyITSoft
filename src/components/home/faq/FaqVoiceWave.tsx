import { memo, useEffect, useRef } from 'react'

interface FaqVoiceWaveProps {
  active: boolean
}

/**
 * Mirrored glowing cyan spectrum waveform rendered on a lightweight 60fps canvas
 * directly underneath the FAQ AI robot mascot while it speaks.
 */
export const FaqVoiceWave = memo(function FaqVoiceWave({ active }: FaqVoiceWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let energy = activeRef.current ? 1 : 0.08
    let phase = 0
    let lastTime = performance.now()

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const target = activeRef.current ? 1 : 0.05
      energy += (target - energy) * Math.min(1, dt * 7.5)
      phase += dt * (activeRef.current ? 5.6 : 1.4)

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = canvas.clientWidth || 360
      const height = canvas.clientHeight || 68
      const targetW = Math.round(width * dpr)
      const targetH = Math.round(height * dpr)
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const midY = height / 2
      const barCount = 72
      const step = width / barCount

      // Glowing center horizon line
      const lineGrad = ctx.createLinearGradient(0, midY, width, midY)
      lineGrad.addColorStop(0, 'rgba(59, 158, 255, 0)')
      lineGrad.addColorStop(0.2, `rgba(59, 158, 255, ${0.28 + energy * 0.4})`)
      lineGrad.addColorStop(0.5, `rgba(224, 242, 254, ${0.45 + energy * 0.55})`)
      lineGrad.addColorStop(0.8, `rgba(59, 158, 255, ${0.28 + energy * 0.4})`)
      lineGrad.addColorStop(1, 'rgba(59, 158, 255, 0)')

      ctx.fillStyle = lineGrad
      ctx.fillRect(0, midY - 0.75, width, 1.5)

      // Moving multi-peak Gaussian envelopes for organic mountain-like speech waves
      const p1 = 0.25 + 0.16 * Math.sin(phase * 0.72)
      const p2 = 0.52 + 0.14 * Math.cos(phase * 0.95 + 1.1)
      const p3 = 0.76 + 0.15 * Math.sin(phase * 0.63 + 2.4)

      const a1 = 0.55 + 0.45 * Math.abs(Math.sin(phase * 1.35))
      const a2 = 0.5 + 0.5 * Math.abs(Math.cos(phase * 1.7 + 0.6))
      const a3 = 0.55 + 0.45 * Math.abs(Math.sin(phase * 1.15 + 2.0))

      const maxAmp = midY - 4

      for (let i = 0; i < barCount; i++) {
        const u = (i + 0.5) / barCount
        const edgeFade = Math.sin(u * Math.PI)

        const g1 = a1 * Math.exp(-Math.pow((u - p1) / 0.085, 2))
        const g2 = a2 * Math.exp(-Math.pow((u - p2) / 0.065, 2))
        const g3 = a3 * Math.exp(-Math.pow((u - p3) / 0.09, 2))
        const ripple =
          0.14 *
          (0.5 + 0.5 * Math.sin(u * 26 - phase * 2.8)) *
          (0.5 + 0.5 * Math.cos(u * 13 + phase * 1.9))

        const raw = Math.min(1, g1 + g2 * 0.9 + g3 + ripple)
        const amp = Math.max(1, raw * edgeFade * energy * maxAmp)

        const x = i * step + step * 0.5
        const barW = Math.max(1.5, step * 0.42)

        // Upper bright cyan/ice-white bar
        const topGrad = ctx.createLinearGradient(x, midY, x, midY - amp)
        topGrad.addColorStop(0, 'rgba(59, 158, 255, 0.95)')
        topGrad.addColorStop(0.65, 'rgba(96, 165, 250, 0.9)')
        topGrad.addColorStop(1, 'rgba(240, 249, 255, 0.98)')

        ctx.fillStyle = topGrad
        ctx.fillRect(x - barW / 2, midY - amp, barW, amp)

        // Mirrored lower reflection bar
        const botGrad = ctx.createLinearGradient(x, midY, x, midY + amp)
        botGrad.addColorStop(0, 'rgba(59, 158, 255, 0.78)')
        botGrad.addColorStop(0.65, 'rgba(59, 158, 255, 0.42)')
        botGrad.addColorStop(1, 'rgba(37, 99, 235, 0.06)')

        ctx.fillStyle = botGrad
        ctx.fillRect(x - barW / 2, midY + 0.5, barW, amp * 0.92)
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <div className="relative -mt-3 w-full max-w-[440px] px-2">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-[72px] w-full sm:h-[82px]"
      />
    </div>
  )
})
