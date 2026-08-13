const SKILL_CATEGORIES = [
  { icon: '🎨', title: 'Frontend', delay: '', tags: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'] },
  { icon: '⚙️', title: 'Backend', delay: 'reveal-delay-1', tags: ['Node.js', 'Python', 'FastAPI', 'Django'] },
  { icon: '🤖', title: 'AI / ML', delay: 'reveal-delay-2', tags: ['OpenAI API', 'TensorFlow', 'RAG'] },
  { icon: '☁️', title: 'Cloud', delay: '', tags: ['AWS', 'GCP', 'Vercel', 'Docker', 'Cloudflare'] },
  { icon: '🛠', title: 'Tools', delay: 'reveal-delay-1', tags: ['Git', 'Figma', 'Postman', 'Supabase', 'Firebase'] },
]

export default function Skills() {
  return (
    <section id="skills" style={{ background: 'linear-gradient(180deg,transparent,var(--bg2),transparent)' }}>
      <div className="section-tag">Tech Arsenal</div>
      <h2 className="section-title reveal">Skills & Stack</h2>
      <p className="section-sub reveal reveal-delay-1">Technologies I wield to bring ideas to life.</p>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat) => (
          <div className={`skill-category reveal ${cat.delay}`} key={cat.title}>
            <div className="skill-cat-title">
              <span>{cat.icon}</span>
              {cat.title}
            </div>
            <div className="skill-tags">
              {cat.tags.map((tag) => (
                <span className="skill-tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
