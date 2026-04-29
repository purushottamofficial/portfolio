import { motion } from 'framer-motion'
import { BadgeCheck, BriefcaseBusiness, PanelsTopLeft, Search, Server, Smartphone } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, SectionTitle } from './ui'

const iconByTitle: Record<string, typeof PanelsTopLeft> = {
  'Website Development': PanelsTopLeft,
  'Admin Panel': BriefcaseBusiness,
  'API Integration': Server,
  'SEO Friendly Websites': Search,
  'Responsive Design': Smartphone,
}

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Experience / Services"
            title="What I can build for you."
            description="End-to-end delivery from modern UI to secure APIs—focused on speed, quality, and business value."
          />
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.services.map((s, idx) => {
            const Icon = iconByTitle[s.title] ?? BadgeCheck
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard className="h-full p-6">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                      <Icon className="h-5 w-5 text-[rgb(var(--cyan))]" />
                    </div>
                    <div>
                      <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">{s.title}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/70">{s.detail}</div>
                    </div>
                  </div>

                  <div className="mt-5 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(52,255,241,0.25),rgba(255,71,214,0.22),transparent)]" />
                  <div className="mt-4 text-xs font-semibold tracking-wide text-white/55">
                    Premium glass UI • Neon micro-interactions
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

