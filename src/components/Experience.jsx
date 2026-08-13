const TIMELINE = [
  {
    icon: '🚀',
    role: 'Full Stack Developer',
    company: 'Techlabs',
    period: '2024-Present',
    desc: 'Leading development of enterprise SaaS products. Architected microservices infrastructure handling 100k+ daily users. Introduced AI features that increased engagement by 40%.',
  },
  {
    icon: '⚡',
    role: 'Frontend Engineer',
    company: 'Reedo Technologies',
    period: '2024 · Full-time',
    desc: 'Built high-performance React applications with complex state management. Reduced load time by 60% through optimization. Led UI component library development used across 5+ products.',
  },
  {
    icon: '🌱',
    role: 'Software Developer Intern',
    company: 'Interface infosys',
    period: '2026 · Internship',
    desc: 'Developed REST APIs with Python/FastAPI. Built automated testing pipelines. Contributed to ML model deployment workflows and data processing scripts.',
  },
]

export default function Experience() {
  return (
    <section id="experience" style={{ background: 'linear-gradient(180deg,transparent,var(--bg2),transparent)' }}>
      <div className="section-tag">Journey</div>
      <h2 className="section-title reveal">
        Experience
        <br />
        Timeline
      </h2>
      <p className="section-sub reveal reveal-delay-1">Where I've been building.</p>

      <div className="timeline">
        {TIMELINE.map((item) => (
          <div className="timeline-item reveal" key={item.role}>
            <div className="timeline-dot">{item.icon}</div>
            <div className="timeline-card">
              <div className="timeline-role">{item.role}</div>
              <div className="timeline-company">{item.company}</div>
              <div className="timeline-period">{item.period}</div>
              <div className="timeline-desc">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
