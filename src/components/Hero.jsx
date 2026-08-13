import { useEffect, useRef, useState } from 'react'

const PHRASES = [
  'Full Stack Developer',
  'Creative Technologist',
  'AI Solutions Builder',
  'SaaS Architect',
  'UI/UX Engineer',
]

export default function Hero({ showParticles }) {
  const [typed, setTyped] = useState('')
  const heroRef = useRef(null)

  // Typewriter effect
  useEffect(() => {
    let pi = 0, ci = 0, del = false
    let timeoutId

    const tick = () => {
      const phrase = PHRASES[pi]
      if (!del) {
        ci++
        setTyped(phrase.slice(0, ci))
        if (ci > phrase.length) {
          del = true
          timeoutId = setTimeout(tick, 1800)
          return
        }
      } else {
        ci--
        setTyped(phrase.slice(0, ci))
        if (ci < 0) {
          del = false
          pi = (pi + 1) % PHRASES.length
          ci = 0
          timeoutId = setTimeout(tick, 300)
          return
        }
      }
      timeoutId = setTimeout(tick, del ? 40 : 80)
    }
    tick()
    return () => clearTimeout(timeoutId)
  }, [])

  // Mouse-follow glow
  useEffect(() => {
    const heroEl = heroRef.current
    const onMove = (e) => {
      const rect = heroEl.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      heroEl.style.setProperty('--mx', x + '%')
      heroEl.style.setProperty('--my', y + '%')
    }
    heroEl.addEventListener('mousemove', onMove)
    return () => heroEl.removeEventListener('mousemove', onMove)
  }, [])

  const particles = showParticles
    ? Array.from({ length: 20 }).map((_, i) => {
        const size = Math.random() * 4 + 2
        const colors = ['#4f8ef7', '#a78bfa', '#22d3ee']
        return (
          <div
            key={i}
            className="particle"
            style={{
              width: size,
              height: size,
              left: Math.random() * 100 + '%',
              background: colors[Math.floor(Math.random() * 3)],
              opacity: Math.random() * 0.5 + 0.2,
              animationDuration: Math.random() * 15 + 8 + 's',
              animationDelay: Math.random() * 10 + 's',
            }}
          ></div>
        )
      })
    : null

  return (
    <div className="hero" id="home" ref={heroRef}>
      <div className="hero-bg">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="blob blob3"></div>
        <div className="grid-bg"></div>
      </div>

      <div className="hero-badge">
        <span className="hero-badge-dot"></span>
        Available for opportunities
      </div>

      <h1 className="hero-title">
        Hi, I'm <br />
        <span className="gradient-text" id="hero-name">
          Srivatsan V
        </span>
      </h1>

      <p className="hero-subtitle">
        <span className="typewriter">{typed}</span>
        <br />
        Building modern digital experiences with precision and creativity.
      </p>

      <div className="hero-cta">
        <a href="#projects" className="btn-primary">
          View Projects →
        </a>
        <a
          href="#"
          className="btn-secondary"
          onClick={(e) => {
            e.preventDefault()
            alert('Resume download initiated! 📄')
          }}
        >
          Download Resume ↓
        </a>
      </div>

      <div className="hero-socials">
        <a href="#" className="social-icon" title="GitHub">⌥</a>
        <a href="#" className="social-icon" title="LinkedIn">in</a>
        <a href="#" className="social-icon" title="Twitter">𝕏</a>
        <a href="#" className="social-icon" title="Email">✉</a>
      </div>

      <div className="scroll-hint">
        <span></span>
        <div className="scroll-line"></div>
      </div>

      {particles}
    </div>
  )
}
