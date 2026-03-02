import C from '../styles/colors'
import type { NavigateFn } from '../types'

interface Props { navigate: NavigateFn }

const INFO = [
  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'hello@conkercrm.io', col: C.primary, bg: C.primaryLight },
  { icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z', label: 'Live chat available', col: C.teal, bg: C.tealLight },
]

export function ContactSection({ navigate }: Props) {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-section-inner">
        <span className="section-badge" style={{ background: C.tealLight, color: C.teal }}>Contact</span>
        <h2 className="section-h2">Let's Talk</h2>
        <p className="section-lead" style={{ marginBottom: 44, maxWidth: '100%' }}>Have questions? We're here and happy to help — reach out any time.</p>

        <div className="contact-badges">
          {INFO.map(item => (
            <div key={item.label} className="contact-badge" style={{ background: item.bg, color: item.col }}>
              <svg viewBox="0 0 24 24" fill="none" width="17" height="17" style={{ flexShrink: 0 }}>
                <path d={item.icon} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item.label}
            </div>
          ))}
        </div>

        <button onClick={() => navigate('contact-page')} className="btn-contact">
          <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Contact Us
        </button>
        <p className="contact-note">We reply within 24 hours on business days.</p>
      </div>
    </section>
  )
}
