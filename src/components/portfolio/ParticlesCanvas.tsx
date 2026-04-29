import { useEffect, useRef } from 'react'

type Props = {
  density?: number
}

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min)
}

export function ParticlesCanvas({ density = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let w = 0
    let h = 0
    let dpr = 1
    let particles: Particle[] = []

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      w = Math.max(1, window.innerWidth)
      h = Math.max(1, window.innerHeight)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const target = Math.floor((w * h) / 24000)
      const count = Math.max(28, Math.floor(target * density))
      particles = new Array(count).fill(null).map(() => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.18, 0.18),
        vy: rand(-0.12, 0.12),
        r: rand(0.8, 2.2),
        a: rand(0.25, 0.75),
      }))
    }

    resize()

    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < -20) p.x = w + 20
        if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        if (p.y > h + 20) p.y = -20

        ctx.beginPath()
        ctx.fillStyle = `rgba(255,255,255,${p.a * 0.55})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const linkDist = 160
      ctx.lineWidth = 1
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dd = Math.sqrt(dx * dx + dy * dy)
          if (dd > linkDist) continue
          const t = 1 - dd / linkDist
          const c = t > 0.6 ? '52,255,241' : '255,71,214'
          ctx.strokeStyle = `rgba(${c},${t * 0.12})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const tick = () => {
      draw()
      raf = window.requestAnimationFrame(tick)
    }

    if (!reduce) raf = window.requestAnimationFrame(tick)
    else draw()

    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [density])

  return <canvas ref={ref} className="absolute inset-0 opacity-60" aria-hidden="true" />
}

