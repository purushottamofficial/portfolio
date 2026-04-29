import { motion } from 'framer-motion'
import { Code2, Globe, Layers3 } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, SectionTitle } from './ui'

const fadeUp = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="About Me"
            title="Full-stack mindset. Product-first execution."
            description="A developer who cares about clean architecture, modern visuals, and scalable delivery."
          />
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="p-6 sm:p-8">
              <div className="space-y-4 text-sm leading-relaxed text-white/75 sm:text-base">
                {portfolio.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">From</div>
                  <div className="mt-2 font-['Syne'] text-lg font-extrabold tracking-tight text-white">India</div>
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Focus</div>
                  <div className="mt-2 font-['Syne'] text-lg font-extrabold tracking-tight text-white">Quality</div>
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Delivery</div>
                  <div className="mt-2 font-['Syne'] text-lg font-extrabold tracking-tight text-white">Scalable</div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid gap-4">
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                    <Code2 className="h-5 w-5 text-[rgb(var(--cyan))]" />
                  </div>
                  <div>
                    <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">Frontend + Backend</div>
                    <div className="mt-1 text-sm leading-relaxed text-white/70">
                      Modern interfaces with reliable APIs, admin systems, and maintainable structure.
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                    <Layers3 className="h-5 w-5 text-[rgb(var(--magenta))]" />
                  </div>
                  <div>
                    <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">Scalable Products</div>
                    <div className="mt-1 text-sm leading-relaxed text-white/70">
                      Clean code, reusable components, predictable patterns, and performance-first UX.
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                    <Globe className="h-5 w-5 text-[rgb(var(--violet))]" />
                  </div>
                  <div>
                    <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">Client-winning Design</div>
                    <div className="mt-1 text-sm leading-relaxed text-white/70">
                      Premium visuals, smooth motion, and conversion-focused presentation.
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

