import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import PageTransition from './components/layout/PageTransition'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Normalizes scroll handling across browsers/trackpads so
    // scroll-driven animations (pin/scrub) feel consistently smooth
    // instead of jittery on some devices.
    const normalizer = ScrollTrigger.normalizeScroll(true)
    return () => normalizer?.kill()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PageTransition />
      </main>
      <Footer />
    </div>
  )
}

export default App
