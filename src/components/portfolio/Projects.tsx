import { motion } from 'framer-motion'
import { ArrowUpRight, Layers, Sparkle } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container, Chip, GlassCard, SectionTitle } from './ui'
import { TiltCard } from './TiltCard'

const fadeUp = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Projects"
            title="Builds that feel fast, modern, and reliable."
            description="A selection of products and systems I love shipping—designed to scale and optimized for conversion."
          />
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {portfolio.projects.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <GlassCard className="relative h-full overflow-hidden p-6">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      background:
                        'radial-gradient(600px 380px at calc(var(--px) * 100%) calc(var(--py) * 100%), rgba(52,255,241,0.18), transparent 55%), radial-gradient(520px 380px at calc((1 - var(--px)) * 100%) calc((1 - var(--py)) * 100%), rgba(255,71,214,0.14), transparent 55%)',
                    }}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-white/55">
                          <Sparkle className="h-4 w-4 text-[rgb(var(--cyan))]" />
                          Featured Build
                        </div>
                        <div className="mt-2 font-['Syne'] text-xl font-extrabold tracking-tight text-white">
                          {p.title}
                        </div>
                      </div>
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                        <Layers className="h-5 w-5 text-white/80" />
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-white/70">{p.description}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <Chip key={t} className="bg-white/[0.06] text-white/80">
                          {t}
                        </Chip>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between rounded-2xl bg-black/30 px-4 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                      <div className="text-xs font-semibold tracking-wide text-white/60">Hover for 3D depth</div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.10] hover:text-white"
                      >
                        View
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

