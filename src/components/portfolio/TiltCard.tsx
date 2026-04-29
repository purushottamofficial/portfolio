import { type CSSProperties, type HTMLAttributes, useEffect, useMemo, useRef } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLDivElement> & {
  maxTilt?: number
}

export function TiltCard({ className, maxTilt = 10, ...props }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  const config = useMemo(() => ({ maxTilt }), [maxTilt])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let raf = 0
    let rx = 0
    let ry = 0
    let tx = 0
    let ty = 0
    let hover = false

    const apply = () => {
      rx += (tx - rx) * 0.16
      ry += (ty - ry) * 0.16

      el.style.setProperty('--rx', `${rx}deg`)
      el.style.setProperty('--ry', `${ry}deg`)
      el.style.setProperty('--h', hover ? '1' : '0')
      raf = window.requestAnimationFrame(apply)
    }

    raf = window.requestAnimationFrame(apply)

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      const dx = px - 0.5
      const dy = py - 0.5
      tx = (-dy * config.maxTilt)
      ty = (dx * config.maxTilt)
      el.style.setProperty('--px', `${px}`)
      el.style.setProperty('--py', `${py}`)
    }

    const onEnter = () => {
      hover = true
    }

    const onLeave = () => {
      hover = false
      tx = 0
      ty = 0
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [config])

  return (
    <div
      ref={ref}
      className={cn(
        'group relative [transform-style:preserve-3d]',
        '[transform:perspective(900px)_rotateX(var(--rx))_rotateY(var(--ry))]',
        'transition-[box-shadow] duration-300',
        className,
      )}
      style={
        {
          ['--rx']: '0deg',
          ['--ry']: '0deg',
          ['--px']: '0.5',
          ['--py']: '0.5',
          ['--h']: '0',
        } as CSSProperties
      }
      {...props}
    />
  )
}
