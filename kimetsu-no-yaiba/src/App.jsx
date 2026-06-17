import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useScrollProgress } from './hooks/useScrollProgress'

// Components — imported now, built step by step
import Cursor           from './components/Cursor'
import Navbar           from './components/Navbar'
import Hero             from './components/Hero'
import Marquee          from './components/Marquee'
import Story            from './components/Story'
import BreathingStyles  from './components/BreathingStyles'
import Characters       from './components/Characters'
import Hashira          from './components/Hashira'
import InfinityCastle   from './components/InfinityCastle'
import Timeline         from './components/Timeline'
import Philosophy       from './components/Philosophy'
import FinalBattle      from './components/FinalBattle'
import Footer           from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  // Wire up scroll progress bar
  useScrollProgress()

  // Refresh ScrollTrigger on font / image load
  useEffect(() => {
    window.addEventListener('load', () => ScrollTrigger.refresh())
    return () => window.removeEventListener('load', () => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      {/* Fixed UI chrome */}
      <div id="scroll-progress" aria-hidden="true" />
      <Cursor />
      <Navbar />

      {/* Page sections — each built in its own step */}
      <main>
        <Hero />
        <Marquee />
        <Story />
        <BreathingStyles />
        <Characters />
        <Hashira />
        <InfinityCastle />
        <Timeline />
        <Philosophy />
        <FinalBattle />
      </main>

      <Footer />
    </>
  )
}


