import { BackgroundFX } from '@/components/portfolio/BackgroundFX'
import { Navbar } from '@/components/portfolio/Navbar'
import { Hero } from '@/components/portfolio/Hero'
import { About } from '@/components/portfolio/About'
import { Skills } from '@/components/portfolio/Skills'
import { Projects } from '@/components/portfolio/Projects'
import { Services } from '@/components/portfolio/Services'
import { WhyHire } from '@/components/portfolio/WhyHire'
import { Testimonials } from '@/components/portfolio/Testimonials'
import { Contact } from '@/components/portfolio/Contact'
import { Footer } from '@/components/portfolio/Footer'

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <BackgroundFX />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WhyHire />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
