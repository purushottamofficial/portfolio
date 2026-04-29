import { useEffect, useMemo, useState } from 'react'

type Options = {
  typingMs?: number
  deletingMs?: number
  pauseMs?: number
}

export function useTypewriter(phrases: readonly string[], options: Options = {}) {
  const typingMs = options.typingMs ?? 36
  const deletingMs = options.deletingMs ?? 22
  const pauseMs = options.pauseMs ?? 900

  const safePhrases = useMemo(() => phrases.filter(Boolean), [phrases])
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [text, setText] = useState('')
  const [mode, setMode] = useState<'typing' | 'pausing' | 'deleting'>('typing')

  useEffect(() => {
    if (safePhrases.length === 0) return

    const full = safePhrases[phraseIndex % safePhrases.length]

    const t = window.setTimeout(() => {
      if (mode === 'typing') {
        const next = full.slice(0, text.length + 1)
        setText(next)
        if (next.length === full.length) setMode('pausing')
        return
      }

      if (mode === 'pausing') {
        setMode('deleting')
        return
      }

      const next = full.slice(0, Math.max(0, text.length - 1))
      setText(next)
      if (next.length === 0) {
        setPhraseIndex((v) => (v + 1) % safePhrases.length)
        setMode('typing')
      }
    }, mode === 'typing' ? typingMs : mode === 'deleting' ? deletingMs : pauseMs)

    return () => window.clearTimeout(t)
  }, [deletingMs, mode, pauseMs, phraseIndex, safePhrases, text, typingMs])

  return { text, phraseIndex }
}

