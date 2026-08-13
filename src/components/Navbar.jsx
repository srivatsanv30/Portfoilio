export default function Navbar({ scrolled, dark, onToggleTheme, onLogoClick }) {
  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <button className="nav-logo" id="logo-click" onClick={onLogoClick}>
        Sri<span>V</span>
      </button>
      <ul className="nav-links">
        <li><a href="#about" onClick={scrollTo('about')}>About</a></li>
        <li><a href="#skills" onClick={scrollTo('skills')}>Skills</a></li>
        <li><a href="#projects" onClick={scrollTo('projects')}>Projects</a></li>
        <li><a href="#experience" onClick={scrollTo('experience')}>Experience</a></li>
        <li><a href="#contact" onClick={scrollTo('contact')}>Contact</a></li>
      </ul>
      <div className="nav-right">
        <button id="theme-toggle" onClick={onToggleTheme}>
          {dark ? '🌙 Dark' : '☀️ Light'}
        </button>
        <button className="nav-cta" onClick={scrollTo('contact')}>
          Let's Talk →
        </button>
      </div>
    </nav>
  )
}
