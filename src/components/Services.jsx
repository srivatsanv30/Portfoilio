const SERVICES = [
  { icon: '🌐', delay: '', title: 'Web Development', desc: 'Full-stack applications built for scale, speed, and seamless user experience.' },
  { icon: '✦', delay: 'reveal-delay-1', title: 'UI/UX Design', desc: 'Intuitive interfaces with motion design that delights and converts users.' },
  { icon: '🤖', delay: 'reveal-delay-2', title: 'AI Integrations', desc: 'LLM-powered features, RAG pipelines, and intelligent automation systems.' },
  { icon: '⚙️', delay: 'reveal-delay-1', title: 'Automation', desc: 'Workflow automation, scraping, scheduling, and API orchestration pipelines.' },
]

export default function Services() {
  return (
    <section id="services">
      <div className="section-tag">What I Do</div>
      <h2 className="section-title reveal">Services I Offer</h2>
      <p className="section-sub reveal reveal-delay-1">End-to-end digital solutions from concept to deployment.</p>

      <div className="services-grid">
        {SERVICES.map((s) => (
          <div className={`service-card reveal ${s.delay}`} key={s.title}>
            <div className="service-icon">{s.icon}</div>
            <div className="service-title">{s.title}</div>
            <div className="service-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
