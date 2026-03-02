import { useState, useEffect } from 'react'
import C from '../styles/colors'
import { BlobBackground } from '../components/BlobBackground'
import { useTyping } from '../hooks/useTyping'
import type { NavigateFn } from '../types'

interface Props { navigate: NavigateFn }

const STATS: [string, string, string][] = [
  ['4,800+', 'Customers',    C.primary],
  ['$284K',  'Open Deals',   C.pink],
  ['98%',    'Satisfaction', C.teal],
  ['143',    'Closed Deals', C.amber],
]

export function HeroSection({ navigate }: Props) {
  const typed = useTyping('Grow Faster with Conker CRM', 50)
  const [sub, setSub] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setSub(true), 1900)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="home" className="hero">
      <BlobBackground />
      <div className="hero-inner">
        <div className="hero-badge">
          <span className="hero-badge-dot">
            <span className="hero-badge-dot-core" />
            <span className="hero-badge-dot-ring" />
          </span>
          <span className="hero-badge-text">MODERN CRM FOR GROWING TEAMS</span>
        </div>

        <h1 className="hero-h1">
          {typed}
          <span className="hero-cursor" />
        </h1>

        <p className={`hero-sub${sub ? ' visible' : ''}`}>
          Pipelines, contacts, automation and insights — all in one beautifully simple place.
        </p>

        <div className={`hero-ctas${sub ? ' visible' : ''}`}>
          <button onClick={() => navigate('signup')} className="btn-hero-primary">Start for free →</button>
          <button className="btn-hero-secondary">Watch demo ▶</button>
        </div>

        <div className={`hero-stats${sub ? ' visible' : ''}`}>
          {STATS.map(([v, l, col]) => (
            <div key={l} className="hero-stat">
              <p className="hero-stat-val" style={{ color: col }}>{v}</p>
              <p className="hero-stat-label">{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll">
        <span className="hero-scroll-label">Scroll</span>
        <svg viewBox="0 0 24 24" fill="none" width="14" height="14" className="hero-scroll-icon">
          <path d="M12 5v14M5 12l7 7 7-7" stroke={C.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
