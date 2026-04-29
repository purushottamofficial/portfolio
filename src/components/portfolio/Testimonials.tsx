import { AnimatePresence, motion } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, SectionTitle } from './ui'

export function Testimonials() {
  const items = useMemo(() => portfolio.testimonials, [])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(() => setIndex((v) => (v + 1) % items.length), 5200)
    return () => window.clearInterval(t)
  }, [items.length, paused])

  const prev = () => setIndex((v) => (v - 1 + items.length) % items.length)
  const next = () => setIndex((v) => (v + 1) % items.length)

  const current = items[index]

  return (
    <section id="testimonials" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Testimonials"
            title="Trusted for clean delivery and premium polish."
            description="Short feedback from people who care about results, speed, and quality."
          />
        </motion.div>

        <GlassCard className="relative overflow-hidden p-6 sm:p-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[rgba(52,255,241,0.16)] blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[rgba(255,71,214,0.14)] blur-3xl" />
          </div>

          <div className="relative flex items-start justify-between gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
              <Quote className="h-5 w-5 text-[rgb(var(--cyan))]" />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.05] text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-sm leading-relaxed text-white/80 sm:text-base">“{current.quote}”</div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-['Syne'] text-base font-extrabold tracking-tight text-white">{current.name}</div>
                    <div className="text-xs font-semibold tracking-wide text-white/55">{current.role}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {items.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIndex(i)}
                        className="p-1"
                        aria-label={`Go to testimonial ${i + 1}`}
                      >
                        <span
                          className={`block h-1.5 w-6 rounded-full transition ${
                            i === index
                              ? 'bg-[rgb(var(--cyan))] shadow-[0_0_16px_rgba(52,255,241,0.5)]'
                              : 'bg-white/20 hover:bg-white/30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </GlassCard>
      </Container>
    </section>
  )
}

