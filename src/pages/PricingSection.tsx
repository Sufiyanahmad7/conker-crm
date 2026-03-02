import C from '../styles/colors'
import { PLANS } from '../data/pricing'
import type { Plan } from '../types'

function PricingCard({ name, price, period, desc, features, cta, highlight }: Plan) {
  return (
    <div className={`pricing-card${highlight ? ' highlight' : ''}`}>
      {highlight && <div className="pricing-popular">✦ Most Popular</div>}
      <p className="pricing-name">{name}</p>
      <div className="pricing-price-row">
        <span className="pricing-price">{price}</span>
        <span className="pricing-period">{period}</span>
      </div>
      <p className="pricing-desc">{desc}</p>
      <ul className="pricing-features">
        {features.map(f => (
          <li key={f} className="pricing-feature">
            <svg viewBox="0 0 20 20" fill="none" width="17" height="17" style={{ flexShrink: 0 }}>
              <circle cx="10" cy="10" r="9" fill={highlight ? 'rgba(255,255,255,0.25)' : C.primaryLight} />
              <path d="M6 10l2.5 2.5L14 7" stroke={highlight ? '#fff' : C.primary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <button className="btn-pricing">{cta}</button>
    </div>
  )
}

export function PricingSection() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-inner">
        <div className="section-head">
          <span className="section-badge" style={{ background: C.pinkLight, color: C.pink }}>Pricing</span>
          <h2 className="section-h2">Simple, honest pricing</h2>
          <p className="section-lead">No hidden fees. No surprises. Cancel any time.</p>
        </div>
        <div className="pricing-grid">
          {PLANS.map(p => <PricingCard key={p.name} {...p} />)}
        </div>
        <p className="pricing-note">All plans include a 14-day free trial. No credit card required.</p>
      </div>
    </section>
  )
}
