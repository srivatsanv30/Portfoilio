import { useEffect, useRef, useState } from 'react'
import CustomCursor from './components/CustomCursor.jsx'
import Loader from './components/Loader.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import EasterEgg from './components/EasterEgg.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  const [loaderHidden, setLoaderHidden] = useState(false)
  const [showParticles, setShowParticles] = useState(false)
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [backTopVisible, setBackTopVisible] = useState(false)
  const [dark, setDark] = useState(true)
  const [easterShow, setEasterShow] = useState(false)
  const clicksRef = useRef(0)

  // Loader + particles timing (matches original 1800ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setLoaderHidden(true)
      setShowParticles(true)
    }, 1800)
    return () => clearTimeout(t)
  }, [])

  // Scroll progress, nav shadow, back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      const p =
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      setProgress(isFinite(p) ? p : 0)
      setScrolled(window.scrollY > 50)
      setBackTopVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Theme: load saved preference on mount
  useEffect(() => {
    const saved = localStorage.getItem('sv_theme')
    if (saved === 'light') {
      setDark(false)
      document.documentElement.setAttribute('data-theme', 'light')
    }
  }, [])

  const toggleTheme = () => {
    setDark((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.removeAttribute('data-theme')
      } else {
        document.documentElement.setAttribute('data-theme', 'light')
      }
      localStorage.setItem('sv_theme', next ? 'dark' : 'light')
      return next
    })
  }

  const handleLogoClick = () => {
    clicksRef.current += 1
    if (clicksRef.current >= 5) {
      setEasterShow(true)
      clicksRef.current = 0
    }
  }

  useReveal()

  return (
    <>
      <CustomCursor />
      <ProgressBar progress={progress} />
      <Loader hidden={loaderHidden} />
      <EasterEgg show={easterShow} onClose={() => setEasterShow(false)} />

      <Navbar
        scrolled={scrolled}
        dark={dark}
        onToggleTheme={toggleTheme}
        onLogoClick={handleLogoClick}
      />

      <Hero showParticles={showParticles} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Contact />
      <Footer />

      <BackToTop visible={backTopVisible} />
    </>
  )
}
