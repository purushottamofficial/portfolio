import { motion } from 'framer-motion'
import { BadgeDollarSign, Brush, Rocket, ShieldCheck } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, SectionTitle } from './ui'

const iconByTitle: Record<string, typeof Rocket> = {
  'Fast Delivery': Rocket,
  'Clean Code': ShieldCheck,
  'Professional Design': Brush,
  'Affordable Pricing': BadgeDollarSign,
}

export function WhyHire() {
  return (
    <section id="hire" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Why Hire Me"
            title="Premium results without the agency overhead."
            description="If you want clean delivery, modern UX, and reliable systems—this is the build style."
          />
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.whyHire.map((w, idx) => {
            const Icon = iconByTitle[w.title] ?? Rocket
            return (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard className="h-full p-6">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                      <Icon className="h-5 w-5 text-[rgb(var(--magenta))]" />
                    </div>
                    <div>
                      <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">{w.title}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/70">{w.detail}</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <GlassCard className="overflow-hidden p-6">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-semibold tracking-wide text-white/55">Delivery promise</div>
                <div className="mt-1 font-['Syne'] text-xl font-extrabold tracking-tight text-white">
                  Smooth animations. Glass UI. Clean backend logic.
                </div>
                <div className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                  You get a modern experience that loads fast, feels premium, and is built to evolve.
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(52,255,241,0.18),rgba(255,71,214,0.18))] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_0_35px_rgba(52,255,241,0.12)] transition hover:shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_0_48px_rgba(255,71,214,0.16)]"
              >
                Start a Project
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  )
}

