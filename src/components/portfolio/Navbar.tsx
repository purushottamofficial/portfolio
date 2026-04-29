import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, Mail, Menu, X } from 'lucide-react'
import { useActiveSection } from '@/hooks/useActiveSection'
import { portfolio } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { Container, GlowButton } from './ui'

const sectionIds = ['home', 'about', 'skills', 'projects', 'services', 'hire', 'testimonials', 'contact'] as const

export function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  const items = useMemo(
    () => [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'services', label: 'Services' },
      { id: 'contact', label: 'Contact' },
    ],
    [],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="fixed inset-x-0 top-0 z-40">
      <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(0,0,0,0.65),transparent)]" />
      <Container className="relative">
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-3 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
          <button
            type="button"
            onClick={() => go('home')}
            className="group flex items-center gap-3 rounded-xl px-2 py-1.5 text-left transition hover:bg-white/[0.05]"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
              <span className="absolute inset-0 rounded-xl bg-[radial-gradient(60%_60%_at_30%_20%,rgba(52,255,241,0.20),transparent_55%)] opacity-90" />
              <span className="font-['Syne'] text-sm font-extrabold tracking-tight">P</span>
            </span>
            <div className="leading-tight">
              <div className="font-['Syne'] text-sm font-extrabold tracking-tight text-white">Purushottam</div>
              <div className="text-xs text-white/60">Full Stack</div>
            </div>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => go(it.id)}
                className={cn(
                  'rounded-full px-3 py-2 text-xs font-semibold tracking-wide text-white/70 transition hover:bg-white/[0.06] hover:text-white',
                  active === it.id && 'bg-white/[0.07] text-white shadow-[0_0_0_1px_rgba(52,255,241,0.18)]',
                )}
              >
                {it.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={portfolio.github}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-white/[0.05] p-2 text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white sm:inline-flex"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolio.email}`}
              className="hidden rounded-full bg-white/[0.05] p-2 text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white sm:inline-flex"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <div className="hidden sm:block">
              <GlowButton onClick={() => go('contact')} className="px-4 py-2 text-xs">
                Hire Me
              </GlowButton>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-full bg-white/[0.05] p-2 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] md:hidden"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden"
          >
            <Container className="relative">
              <div className="mt-3 rounded-2xl bg-white/[0.06] p-3 backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                <div className="grid gap-1">
                  {items.map((it) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => go(it.id)}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/[0.06] hover:text-white',
                        active === it.id && 'bg-white/[0.07] shadow-[0_0_0_1px_rgba(52,255,241,0.18)]',
                      )}
                    >
                      {it.label}
                      <span className="h-2 w-2 rounded-full bg-[rgb(var(--cyan))] opacity-60" />
                    </button>
                  ))}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={portfolio.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] px-3 py-3 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] px-3 py-3 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export const portfolioSectionIds = sectionIds

