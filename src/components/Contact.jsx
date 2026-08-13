import { useState } from 'react'

const CONTACT_ITEMS = [
  { icon: '✉', label: 'Email', value: 'srivatsan116@gmail.com' },
  { icon: 'in', label: 'LinkedIn', value: 'linkedin.com/in/srivatsan-v' },
  { icon: '⌥', label: 'GitHub', value: 'github.com/srivatsanv30' },
  { icon: '𝕏', label: 'Twitter / X', value: '@srivatsan_dev' },
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1500)
  }

  return (
    <section id="contact">
      <div className="section-tag">Get in Touch</div>
      <h2 className="section-title reveal">
        Let's build something
        <br />
        <span style={{ color: 'var(--accent)' }}>remarkable</span>
      </h2>
      <p className="section-sub reveal reveal-delay-1">
        Open to freelance projects, full-time roles, and exciting collaborations.
      </p>

      <div className="contact-wrapper">
        <div className="contact-info reveal">
          {CONTACT_ITEMS.map((item) => (
            <div className="contact-item" key={item.label}>
              <div className="contact-icon">{item.icon}</div>
              <div>
                <div className="contact-label">{item.label}</div>
                <div className="contact-value">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <form className="contact-form reveal reveal-delay-1" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-input" type="text" placeholder=" " />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" placeholder=" " />
          </div>
          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea className="form-textarea" placeholder="Tell me about your project..."></textarea>
          </div>
          <button
            type="submit"
            className="form-submit"
            disabled={status !== 'idle'}
            style={status === 'sent' ? { background: 'linear-gradient(135deg,#10b981,#22d3ee)' } : undefined}
          >
            {status === 'idle' && "Send Message →"}
            {status === 'sending' && 'Sending...'}
            {status === 'sent' && '✓ Message Sent!'}
          </button>
        </form>
      </div>
    </section>
  )
}
