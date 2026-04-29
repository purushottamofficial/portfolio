import { motion } from 'framer-motion'
import { ArrowRight, Github, Sparkles } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { useTypewriter } from '@/hooks/useTypewriter'
import { Container, GlowButton, GlassCard, Chip } from './ui'

export function Hero() {
  const { text } = useTypewriter(portfolio.heroTyping, { typingMs: 34, deletingMs: 22, pauseMs: 900 })

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="relative pt-28 sm:pt-32">
      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1 text-xs font-semibold tracking-wide text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
              <Sparkles className="h-4 w-4 text-[rgb(var(--cyan))]" />
              Premium dark portfolio
            </div>

            <h1 className="mt-5 font-['Syne'] text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {portfolio.name}
            </h1>
            <div className="mt-2 text-sm font-semibold tracking-wide text-white/70 sm:text-base">
              {portfolio.title}
            </div>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {portfolio.tagline}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm">
              <span className="rounded-full bg-white/[0.06] px-3 py-1 font-semibold text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                Building:
              </span>
              <span className="relative font-['Syne'] text-base font-extrabold tracking-tight text-white">
                {text}
                <span className="ml-1 inline-block h-5 w-[2px] translate-y-[2px] animate-pulse bg-[rgb(var(--cyan))] shadow-[0_0_18px_rgba(52,255,241,0.6)]" />
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <GlowButton onClick={() => go('contact')}>
                Hire Me
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
              <GlowButton variant="secondary" onClick={() => go('projects')}>
                View Projects
              </GlowButton>
              <a
                href={portfolio.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
              {portfolio.counters.map((c) => (
                <GlassCard key={c.label} className="p-4">
                  <div className="font-['Syne'] text-2xl font-extrabold tracking-tight text-white">
                    {c.value}
                    {c.suffix}
                  </div>
                  <div className="mt-1 text-xs font-semibold tracking-wide text-white/60">{c.label}</div>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18, rotateX: 6 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="pointer-events-none absolute -inset-8 -z-10 blur-3xl">
              <div className="absolute left-2 top-8 h-56 w-56 rounded-full bg-[rgba(52,255,241,0.22)]" />
              <div className="absolute right-0 top-16 h-52 w-52 rounded-full bg-[rgba(255,71,214,0.18)]" />
              <div className="absolute bottom-0 left-12 h-56 w-56 rounded-full bg-[rgba(139,92,246,0.18)]" />
            </div>

            <GlassCard className="overflow-hidden p-6">
              <div className="flex items-center justify-between">
                <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">Signature Stack</div>
                <Chip className="bg-white/[0.07] text-white/80">India • Remote</Chip>
              </div>

              <div className="mt-5 grid gap-3">
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Frontend</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['React.js', 'Tailwind', 'UI Motion'].map((t) => (
                      <Chip key={t} className="bg-white/[0.06]">
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Backend</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['Node.js', 'Express.js', 'PHP', 'CodeIgniter'].map((t) => (
                      <Chip key={t} className="bg-white/[0.06]">
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Databases</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['MySQL', 'MongoDB'].map((t) => (
                      <Chip key={t} className="bg-white/[0.06]">
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-white/[0.06] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                <div>
                  <div className="text-xs font-semibold tracking-wide text-white/60">Available for</div>
                  <div className="mt-1 font-['Syne'] text-base font-extrabold tracking-tight text-white">
                    Web Apps • Admin Panels • APIs
                  </div>
                </div>
                <div className="h-10 w-10 rounded-2xl bg-[radial-gradient(60%_60%_at_30%_20%,rgba(52,255,241,0.24),transparent_55%)] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]" />
              </div>
            </GlassCard>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <GlassCard className="p-4">
                <div className="text-xs font-semibold tracking-wide text-white/60">Specialty</div>
                <div className="mt-2 font-['Syne'] text-base font-extrabold tracking-tight text-white">Scalable Products</div>
              </GlassCard>
              <GlassCard className="p-4">
                <div className="text-xs font-semibold tracking-wide text-white/60">Delivery</div>
                <div className="mt-2 font-['Syne'] text-base font-extrabold tracking-tight text-white">Fast & Clean</div>
              </GlassCard>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(52,255,241,0.35),rgba(255,71,214,0.30),transparent)]" />
      </Container>
    </section>
  )
}

