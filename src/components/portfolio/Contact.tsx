import { motion } from 'framer-motion'
import { Github, Mail, MessageCircle, Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { portfolio } from '@/data/portfolio'
import { Container, GlassCard, GlowButton, SectionTitle } from './ui'

function encode(v: string) {
  return encodeURIComponent(v)
}

export function Contact() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const mailto = useMemo(() => {
    const subject = `Project inquiry for ${portfolio.name}`
    const body = [`Hi Purushottam,`, '', `My name: ${name || '(your name)'}`, '', `Message:`, message || '(your message)', '', '— Sent from your portfolio site'].join(
      '\n',
    )
    return `mailto:${portfolio.email}?subject=${encode(subject)}&body=${encode(body)}`
  }, [message, name])

  const wa = useMemo(() => {
    const text = [
      portfolio.contact.whatsappText,
      name ? `\n\nName: ${name}` : '',
      message ? `\nMessage: ${message}` : '',
    ].join('')
    return `https://wa.me/?text=${encode(text)}`
  }, [message, name])

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTitle
            eyebrow="Contact"
            title="Let’s build something that looks premium and works flawlessly."
            description="Send a quick message and I’ll reply with questions, a plan, and next steps."
          />
        </motion.div>

        <div className="grid gap-4 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Your name</div>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white outline-none shadow-[0_0_0_1px_rgba(255,255,255,0.12)] placeholder:text-white/35 focus:shadow-[0_0_0_1px_rgba(52,255,241,0.30)]"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Email</div>
                  <a
                    href={`mailto:${portfolio.email}`}
                    className="mt-2 inline-flex w-full items-center justify-between gap-3 rounded-xl bg-white/[0.06] px-3 py-2 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.12)] transition hover:bg-white/[0.09] hover:text-white"
                  >
                    <span className="truncate">{portfolio.email}</span>
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                <div className="text-xs font-semibold tracking-wide text-white/55">Project message</div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 h-32 w-full resize-none rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white outline-none shadow-[0_0_0_1px_rgba(255,255,255,0.12)] placeholder:text-white/35 focus:shadow-[0_0_0_1px_rgba(255,71,214,0.28)]"
                  placeholder="Tell me what you want to build..."
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={mailto} className="inline-flex">
                  <GlowButton>
                    Send Email
                    <Send className="h-4 w-4" />
                  </GlowButton>
                </a>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                >
                  WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={portfolio.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white/80 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] transition hover:bg-white/[0.08] hover:text-white"
                >
                  GitHub Profile
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06] shadow-[0_0_0_1px_rgba(255,255,255,0.10)]">
                  <MessageCircle className="h-5 w-5 text-[rgb(var(--cyan))]" />
                </div>
                <div>
                  <div className="font-['Syne'] text-lg font-extrabold tracking-tight text-white">Quick response</div>
                  <div className="text-xs font-semibold tracking-wide text-white/55">Clear communication • Fast execution</div>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-white/70">
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">Best for</div>
                  <div className="mt-2 font-semibold text-white/80">
                    Websites, admin panels, API integrations, CRUD systems, scalable product builds.
                  </div>
                </div>
                <div className="rounded-2xl bg-black/30 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
                  <div className="text-xs font-semibold tracking-wide text-white/55">What you’ll get</div>
                  <div className="mt-2 font-semibold text-white/80">Modern UI • Clean code • Smooth animations • Fast loading</div>
                </div>
              </div>

              <div className="mt-6 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(52,255,241,0.35),rgba(255,71,214,0.30),transparent)]" />

              <div className="mt-6 text-xs font-semibold tracking-wide text-white/55">
                Tip: Mention your timeline, key pages, and required integrations.
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

