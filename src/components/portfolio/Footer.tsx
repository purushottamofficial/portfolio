import { Heart } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Container } from './ui'

export function Footer() {
  return (
    <footer className="relative py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-white/[0.05] px-6 py-6 text-center text-sm text-white/70 shadow-[0_0_0_1px_rgba(255,255,255,0.10)] sm:flex-row sm:text-left">
          <div className="font-semibold">Made with</div>
          <div className="inline-flex items-center gap-2 font-semibold text-white/80">
            <Heart className="h-4 w-4 text-[rgb(var(--magenta))]" />
            by {portfolio.name}
          </div>
          <a href={portfolio.github} target="_blank" rel="noreferrer" className="font-semibold hover:text-white">
            {new URL(portfolio.github).hostname}/{portfolio.github.split('/').slice(-1)[0]}
          </a>
        </div>
      </Container>
    </footer>
  )
}

