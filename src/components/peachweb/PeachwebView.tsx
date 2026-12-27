import { useState, Suspense, Component, useEffect } from 'react'
import type { ReactNode } from 'react'
import PeachwebPreloader from './PeachwebPreloader'
import PeachwebNavbar from './PeachwebNavbar'
import PeachwebHero from './PeachwebHero'
import PeachwebStudio from './PeachwebStudio'
import PeachwebServices from './PeachwebServices'
import PeachwebCaseStudies from './PeachwebCaseStudies'
import PeachwebApproach from './PeachwebApproach'
import PeachwebProcess from './PeachwebProcess'
import PeachwebStats from './PeachwebStats'
import PeachwebTestimonials from './PeachwebTestimonials'
import PeachwebFooter from './PeachwebFooter'
import TwisterHeroCanvas from './TwisterHeroCanvas'

function StudioBackdrop() {
  return <div aria-hidden="true" style={{ position:'absolute', inset:0, background:'#191916', display:'grid', placeItems:'center' }}><img src="/brand/nord-logo-icon.svg" alt="" style={{ width:'clamp(180px, 32vw, 400px)', opacity:.10, filter:'grayscale(1)' }}/></div>
}

class StudioCanvasBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state = {failed:false}
  static getDerivedStateFromError() { return {failed:true} }
  render() { return this.state.failed ? <StudioBackdrop/> : this.props.children }
}

interface PeachwebViewProps {
  onNavigateToShowroom?: () => void
}

export default function PeachwebView({ onNavigateToShowroom }: PeachwebViewProps) {
  const [loaded, setLoaded] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduceMotion(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const scrollToSection = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    }
  }

  return (
    <div
      style={{
        background: '#050505',
        color: '#ffffff',
        minHeight: '100vh',
        fontFamily: "'DM Sans', 'Inter', sans-serif",
        position: 'relative',
        overflowX: 'hidden',
      }}
    >
      {!loaded && !reduceMotion && <PeachwebPreloader onLoaded={() => setLoaded(true)} />}

      {/* ── Fixed 3D Twister Scene with Studio Grey Gradient ── */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      >
        {reduceMotion ? <StudioBackdrop/> : <StudioCanvasBoundary>
          <Suspense fallback={<StudioBackdrop/>}><TwisterHeroCanvas /></Suspense>
        </StudioCanvasBoundary>}
      </div>

      <PeachwebNavbar
        onNavigateToSection={scrollToSection}
        onNavigateToShowroom={onNavigateToShowroom}
      />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <PeachwebHero
          onGetStarted={() => scrollToSection('contact')}
          onLearnMore={() => scrollToSection('about')}
        />

        <PeachwebStudio />

        <PeachwebServices onGetStarted={() => scrollToSection('contact')} />

        <PeachwebCaseStudies onGetStarted={() => scrollToSection('contact')} onNavigateToShowroom={onNavigateToShowroom} />

        <PeachwebApproach />

        <PeachwebProcess />

        <PeachwebStats onGetStarted={() => scrollToSection('contact')} />

        <PeachwebTestimonials />

        {/* Team section removed per user request: solo founder */}

        <PeachwebFooter
          onNavigateToSection={scrollToSection}
        />
      </main>
    </div>
  )
}
