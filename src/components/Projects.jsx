const PROJECTS = [
  {
    delay: '',
    badge: '⬡',
    badgeColor: 'rgba(79,142,247,0.3)',
    bg: 'linear-gradient(135deg,#0f2044,#1a1060)',
    label: 'Civic AI',
    title: 'Civic Issue AI',
    desc: 'Full-stack AI platform with RAG pipeline, vector search, and real-time streaming LLM responses.',
    tags: ['Next.js', 'LangChain', 'Supabase', 'OpenAI'],
  },
  {
    delay: 'reveal-delay-1',
    badge: '◈',
    badgeColor: 'rgba(34,211,238,0.3)',
    bg: 'linear-gradient(135deg,#0a2010,#001a10)',
    label: 'Byease',
    title: 'E-commerce website',
    desc: 'Real-time analytics dashboard with interactive visualizations, custom charts, and CSV export capabilities.',
    tags: ['React', 'D3.js', 'FastAPI', 'PostgreSQL'],
  },
  {
    delay: 'reveal-delay-2',
    badge: '⬡',
    badgeColor: 'rgba(167,139,250,0.3)',
    bg: 'linear-gradient(135deg,#1a0530,#0d0020)',
    label: 'Suvai',
    title: 'Restaurent Marketing Website',
    desc: 'AI-powered CRM with intelligent lead scoring, automated follow-ups, and predictive sales analytics.',
    tags: ['Vue.js', 'Node.js', 'MongoDB', 'ML'],
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-tag">Featured Work</div>
      <h2 className="section-title reveal">
        Projects that
        <br />
        push boundaries
      </h2>
      <p className="section-sub reveal reveal-delay-1">A curated selection of my best builds.</p>

      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <div className={`project-card reveal ${p.delay}`} key={p.title}>
            <div className="project-img">
              <div
                className="project-img-gradient"
                style={{ background: p.bg, width: '100%', fontSize: 52, color: p.badgeColor }}
              >
                {p.badge}
              </div>
              <div style={{ position: 'absolute', fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: '#fff' }}>
                {p.label}
              </div>
            </div>
            <div className="project-body">
              <div className="project-title">{p.title}</div>
              <div className="project-desc">{p.desc}</div>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span className="project-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                <button className="project-link primary">Live Demo ↗</button>
                <button className="project-link">GitHub ⌥</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
