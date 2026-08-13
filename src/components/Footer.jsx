export default function Footer() {
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer>
      <div className="footer-logo">
        Sri<span>V</span>
      </div>
      <div className="footer-text">Full Stack Developer & Creative Technologist · Tamil Nadu, India</div>
      <div className="footer-links">
        <a href="#home" onClick={scrollTo('home')}>Home</a>
        <a href="#about" onClick={scrollTo('about')}>About</a>
        <a href="#skills" onClick={scrollTo('skills')}>Skills</a>
        <a href="#projects" onClick={scrollTo('projects')}>Projects</a>
        <a href="#experience" onClick={scrollTo('experience')}>Experience</a>
        <a href="#contact" onClick={scrollTo('contact')}>Contact</a>
      </div>
      <div className="footer-copy">© 2026 Srivatsan V. Crafted with precision & passion.</div>
    </footer>
  )
}
