import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import ProgressBar from '@/components/ProgressBar'
import CustomCursor from '@/components/CustomCursor'
import ScrollReveal from '@/components/ScrollReveal'

export default function Home() {
  return (
    <main className="font-display">
      <CustomCursor />
      <ProgressBar />
      <ScrollReveal />
      <Navigation />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
    </main>
  )
}
