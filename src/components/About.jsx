export default function About() {
  return (
    <section id="about">
      <div className="section-tag">About Me</div>
      <h2 className="section-title reveal">
        The mind behind
        <br />
        the machine
      </h2>
      <p className="section-sub reveal reveal-delay-1">
        Passionate developer crafting scalable, intelligent, and beautiful digital products.
      </p>

      <div className="bento-grid">
        <div className="bento-card reveal">
          <div className="bento-num">2+</div>
          <div className="bento-label">Years of experience building production Websites</div>
        </div>
        <div className="bento-card reveal reveal-delay-1">
          <div className="bento-num">5+</div>
          <div className="bento-label">Projects shipped across web, mobile & AI</div>
        </div>
        <div className="bento-card reveal reveal-delay-2">
          <div className="bento-num">8+</div>
          <div className="bento-label">Happy clients & collaborations</div>
        </div>
        <div className="bento-card span2 reveal">
          <div className="bento-title">Who am I?</div>
          <p style={{ color: 'var(--text2)', fontSize: 15, lineHeight: 1.8 }}>
            I'm Srivatsan V — a Full Stack Developer & Creative Technologist from Tamil Nadu,
            India. I architect end-to-end digital solutions, from pixel-perfect frontends to
            robust backend systems, AI integrations, and cloud infrastructure. I believe great
            software should be both powerful and beautiful.
          </p>
        </div>
        <div
          className="bento-card reveal reveal-delay-1"
          style={{ background: 'linear-gradient(135deg,rgba(79,142,247,0.1),rgba(167,139,250,0.08))' }}
        >
          <div style={{ fontSize: 40, marginBottom: 16 }}>🏆</div>
          <div className="bento-title" style={{ fontSize: 16 }}>Top Achiever</div>
          <div className="bento-label">participated 2+ Hackathons & open source contributor</div>
        </div>
      </div>
    </section>
  )
}
