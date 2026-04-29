import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let x = window.innerWidth * 0.5
    let y = window.innerHeight * 0.3
    let tx = x
    let ty = y

    const apply = () => {
      x += (tx - x) * 0.12
      y += (ty - y) * 0.12
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = window.requestAnimationFrame(apply)
    }

    raf = window.requestAnimationFrame(apply)

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="absolute left-0 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-70 blur-2xl"
      style={{
        background:
          'radial-gradient(circle at 30% 30%, rgba(52,255,241,0.24), transparent 55%), radial-gradient(circle at 60% 60%, rgba(255,71,214,0.20), transparent 58%), radial-gradient(circle at 50% 50%, rgba(139,92,246,0.12), transparent 62%)',
      }}
      aria-hidden="true"
    />
  )
}

