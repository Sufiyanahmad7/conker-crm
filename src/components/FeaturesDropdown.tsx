import { useState, useEffect, useRef } from 'react'
import { FEATURE_DROPDOWN_ITEMS } from '../data/features'
import type { NavigateFn } from '../types'

interface Props { onNavigate: NavigateFn }

export function FeaturesDropdown({ onNavigate }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const goFeatures = () => { setOpen(false); onNavigate('features-page') }

  return (
    <div ref={ref} className="dd-wrap">
      <button
        onClick={() => setOpen(o => !o)}
        className={`dd-trigger${open ? ' open' : ''}`}
      >
        Features
        <svg viewBox="0 0 16 16" fill="none" className={`dd-chevron${open ? ' rotated' : ''}`}>
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className={`dd-panel${open ? ' open' : ''}`}>
        <div className="dd-arrow" />
        <div className="dd-grid">
          {FEATURE_DROPDOWN_ITEMS.map((f) => (
            <button
              key={f.label}
              onClick={goFeatures}
              className="dd-item"
              style={{ '--item-bg': f.bg } as React.CSSProperties}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = f.bg }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <span className="dd-icon-wrap" style={{ background: f.bg }}>
                <svg viewBox="0 0 24 24" fill="none" width="16" height="16" style={{ color: f.col }}>
                  <path d={f.icon} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="dd-label">{f.label}</p>
                <p className="dd-desc">{f.desc}</p>
              </div>
            </button>
          ))}
        </div>
        <div className="dd-footer">
          <button onClick={goFeatures} className="dd-footer-btn">View all features →</button>
        </div>
      </div>
    </div>
  )
}
