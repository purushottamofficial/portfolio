import { useEffect, useMemo, useState } from 'react'
import { ParticlesCanvas } from './ParticlesCanvas'
import { CursorGlow } from './CursorGlow'

type Props = {
  intensity?: number
}

export function BackgroundFX({ intensity = 1 }: Props) {
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const touch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches
    setIsTouch(touch)
  }, [])

  const density = useMemo(() => {
    const base = isTouch ? 0.45 : 1
    return Math.max(0.2, base * intensity)
  }, [intensity, isTouch])

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <ParticlesCanvas density={density} />
      {!isTouch && <CursorGlow />}
      <div className="noise-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(1200px_800px_at_50%_0%,rgba(255,255,255,0.08),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.35),transparent_35%,rgba(0,0,0,0.55))]" />
    </div>
  )
}

