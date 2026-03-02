import C from '../styles/colors'
import { ALL_FEATURES } from '../data/features'
import type { Feature } from '../types'

function FeatureCard({ icon, title, desc, cat, col, bg }: Feature) {
  return (
    <div className="feature-card">
      <div className="feature-icon" style={{ background: bg }}>
        <svg viewBox="0 0 24 24" fill="none" width="22" height="22" style={{ color: col }}>
          <path d={icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <span className="feature-cat" style={{ background: bg, color: col }}>{cat}</span>
        <h3 className="feature-title">{title}</h3>
        <p className="feature-desc">{desc}</p>
      </div>
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="features-inner">
        <div className="section-head">
          <span className="section-badge" style={{ background: C.primaryLight, color: C.primary }}>Features</span>
          <h2 className="section-h2">Everything your team needs</h2>
          <p className="section-lead">Built around the workflows your sales team already uses — no bloat, no fluff.</p>
        </div>
        <div className="features-grid">
          {ALL_FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>
    </section>
  )
}
