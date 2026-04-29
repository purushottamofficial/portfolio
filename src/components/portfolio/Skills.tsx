import { motion } from 'framer-motion'
import { Braces, Database, Hammer, LayoutDashboard } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, SectionTitle } from './ui'

const icons = {
  Frontend: LayoutDashboard,
  Backend: Braces,
  Database: Database,
  Tools: Hammer,
} as const

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-white/85">{name}</div>
        <div className="text-xs font-semibold text-white/55">{level}%</div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <motion.div
          className="h-full rounded-full bg-[linear-gradient(90deg,rgba(52,255,241,0.85),rgba(139,92,246,0.75),rgba(255,71,214,0.85))] shadow-[0_0_20px_rgba(52,255,241,0.25)]"
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(100, Math.max(0, level))}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export function Skills() {
  const groups = portfolio.skills

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Skills"
            title="Modern stack, production-ready execution."
            description="A clean blend of frontend polish, backend reliability, and tools that ship."
          />
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-12">
          {(Object.keys(groups) as Array<keyof typeof groups>).map((key, idx) => {
            const Icon = icons[key]
            return (
              <motion.div
                key={key}
                className="lg:col-span-6"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                        <Icon className="h-5 w-5 text-[rgb(var(--cyan))]" />
                      </div>
                      <div>
                        <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">{key}</div>
                        <div className="text-xs font-semibold tracking-wide text-white/55">Core capabilities</div>
                      </div>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-[rgb(var(--magenta))] shadow-[0_0_18px_rgba(255,71,214,0.5)]" />
                  </div>
                  <div className="mt-5 grid gap-3">
                    {groups[key].map((s) => (
                      <SkillBar key={s.name} name={s.name} level={s.level} />
                    ))}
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

