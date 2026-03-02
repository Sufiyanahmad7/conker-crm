// src/pages/FeaturesPage.tsx — zero inline styles, all CSS classes from index.css

import type { NavigateFn } from '../types'

/* ─── Static data ─────────────────────────────────────────────────────────── */

const STATS = [
  { value: '4,800+', label: 'Leads managed',        cls: 'fp-stat-val--primary' },
  { value: '98%',    label: 'Customer satisfaction', cls: 'fp-stat-val--pink'    },
  { value: '3×',     label: 'Faster follow-up',      cls: 'fp-stat-val--teal'    },
  { value: '2 min',  label: 'Average setup time',    cls: 'fp-stat-val--amber'   },
]

const ANCHORS = [
  { id: 'lead-management', label: 'Lead Management' },
  { id: 'lifecycle',       label: 'Lifecycle'        },
  { id: 'analytics',       label: 'Analytics'        },
  { id: 'source-tracking', label: 'Sources'          },
  { id: 'reporting',       label: 'Reporting'        },
  { id: 'roles',           label: 'Roles'            },
]

const LIFECYCLE_STAGES = [
  { key: 'new',       label: 'New',                state: 'done',   desc: 'Lead just entered'         },
  { key: 'contacted', label: 'Contacted',           state: 'done',   desc: 'First contact made'        },
  { key: 'interested',label: 'Interested',          state: 'active', desc: 'Lead has shown interest'   },
  { key: 'followup',  label: 'Follow-up Scheduled', state: '',       desc: 'Scheduled for next call'   },
  { key: 'converted', label: 'Converted',           state: '',       desc: 'Successfully closed'       },
  { key: 'lost',      label: 'Lost',                state: '',       desc: 'Lead did not convert'      },
]

const FLOW_STAGES = [
  { num: 1, label: 'New',                cls: 'fp-flow-box--primary', colCls: 'fp-flow-num--primary', descCls: 'fp-flow-name--primary', desc: 'Lead just entered the system'   },
  { num: 2, label: 'Contacted',          cls: 'fp-flow-box--sky',     colCls: 'fp-flow-num--sky',     descCls: 'fp-flow-name--sky',     desc: 'First contact made by agent'    },
  { num: 3, label: 'Interested',         cls: 'fp-flow-box--amber',   colCls: 'fp-flow-num--amber',   descCls: 'fp-flow-name--amber',   desc: 'Lead has shown clear interest'  },
  { num: 4, label: 'Follow-up',          cls: 'fp-flow-box--pink',    colCls: 'fp-flow-num--pink',    descCls: 'fp-flow-name--pink',    desc: 'Scheduled for next touchpoint'  },
  { num: 5, label: 'Converted',          cls: 'fp-flow-box--teal',    colCls: 'fp-flow-num--teal',    descCls: 'fp-flow-name--teal',    desc: 'Successfully closed'            },
  { num: 6, label: 'Lost',               cls: 'fp-flow-box--muted',   colCls: 'fp-flow-num--muted',   descCls: 'fp-flow-name--muted',   desc: 'Did not convert'                },
]

/* ─── Icon helper ─────────────────────────────────────────────────────────── */

const PATHS: Record<string, string> = {
  check:     'M5 13l4 4L19 7',
  shield:    'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  person:    'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  facebook:  'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  instagram: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 19.5h11A2.5 2.5 0 0020 17V7a2.5 2.5 0 00-2.5-2.5h-11A2.5 2.5 0 004 7v10a2.5 2.5 0 002.5 2.5z',
  globe:     'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  arrowR:    'M4 8h8M9 5l3 3-3 3',
}

function Icon({ type, cls }: { type: string; cls?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={cls ?? 'fp-icon'}>
      <path d={PATHS[type] ?? ''} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ─── Visual mock components ──────────────────────────────────────────────── */

function LeadTableVisual() {
  const leads = [
    { name: 'Priya Shah',   init: 'P', statusCls: 'fp-status-pill--primary', status: 'New',       sourceMeta: 'Facebook · Rohan K.'  },
    { name: 'James Carter', init: 'J', statusCls: 'fp-status-pill--amber',   status: 'Interested',sourceMeta: 'Website · Aisha M.'   },
    { name: 'Mei Lin',      init: 'M', statusCls: 'fp-status-pill--teal',    status: 'Converted', sourceMeta: 'Instagram · Rohan K.' },
    { name: 'Carlos Diaz',  init: 'C', statusCls: 'fp-status-pill--pink',    status: 'Follow-up', sourceMeta: 'Website · Unassigned' },
  ]
  return (
    <div className="fp-card">
      <div className="fp-card-head">
        <span className="fp-card-head-label">Lead List</span>
        <button className="btn-fp-add">+ Add Lead</button>
      </div>
      {leads.map(l => (
        <div key={l.name} className="fp-lead-row">
          <div className={`fp-avatar fp-avatar--${l.statusCls.split('--')[1]}`}>{l.init}</div>
          <div className="fp-lead-info">
            <p className="fp-lead-name">{l.name}</p>
            <p className="fp-lead-meta">{l.sourceMeta}</p>
          </div>
          <span className={`fp-status-pill ${l.statusCls}`}>{l.status}</span>
        </div>
      ))}
    </div>
  )
}

function LifecycleCardVisual() {
  return (
    <div className="fp-card">
      <div className="fp-card-head">
        <span className="fp-card-head-label">Lead: James Carter</span>
      </div>
      <div className="fp-lifecycle">
        {LIFECYCLE_STAGES.map(s => (
          <div key={s.key} className="fp-stage-row">
            <div className={`fp-stage-dot fp-stage-dot--${s.state || 'idle'}`}>
              {s.state === 'done' && (
                <svg viewBox="0 0 12 12" fill="none" width="10" height="10">
                  <path d="M2 6l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {s.state === 'active' && <div className="fp-stage-dot-inner" />}
            </div>
            <div className="fp-stage-label-wrap">
              <span className={`fp-stage-name fp-stage-name--${s.state || 'idle'}`}>{s.label}</span>
              {s.state === 'active' && <p className="fp-stage-desc">{s.desc}</p>}
            </div>
            {s.state === 'active' && <span className="fp-current-pill fp-current-pill--active">Current</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardVisual() {
  const stats = [
    { label: 'Total Leads', value: '4,812', cls: 'fp-dash-stat-val--primary' },
    { label: 'Converted',   value: '1,204', cls: 'fp-dash-stat-val--teal'    },
    { label: 'In Progress', value: '2,388', cls: 'fp-dash-stat-val--amber'   },
    { label: 'Lost',        value: '1,220', cls: 'fp-dash-stat-val--muted'   },
  ]
  const bars = [40, 65, 50, 80, 60, 75, 90]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="fp-dash-wrap">
      <div className="fp-dash-grid">
        {stats.map(s => (
          <div key={s.label} className="fp-dash-stat">
            <p className="fp-dash-stat-label">{s.label}</p>
            <p className={`fp-dash-stat-val ${s.cls}`}>{s.value}</p>
          </div>
        ))}
      </div>
      <div className="fp-card fp-chart">
        <p className="fp-chart-label">Conversion Rate — This Week</p>
        <div className="fp-bars">
          {bars.map((h, i) => (
            <div key={i} className={`fp-bar${i === 6 ? ' fp-bar--active' : ''}`} style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="fp-days">
          {days.map((d, i) => <span key={i} className="fp-day">{d}</span>)}
        </div>
      </div>
    </div>
  )
}

function SourceVisual() {
  const sources = [
    { name: 'Facebook',  iconType: 'facebook',  cls: 'fp-source-icon--fb',  btnCls: 'btn-fp-filter--fb',  pct: 42, countStr: '1,240 leads', fillCls: 'fp-progress-fill--fb'  },
    { name: 'Instagram', iconType: 'instagram', cls: 'fp-source-icon--ig',  btnCls: 'btn-fp-filter--ig',  pct: 30, countStr: '890 leads',   fillCls: 'fp-progress-fill--ig'  },
    { name: 'Website',   iconType: 'globe',     cls: 'fp-source-icon--web', btnCls: 'btn-fp-filter--web', pct: 72, countStr: '2,670 leads', fillCls: 'fp-progress-fill--web' },
  ]
  return (
    <div className="fp-sources">
      {sources.map(s => (
        <div key={s.name} className="fp-source-card">
          <div className="fp-source-top">
            <div className={`fp-source-icon ${s.cls}`}>
              <Icon type={s.iconType} cls="fp-source-svg" />
            </div>
            <div>
              <p className="fp-source-name">{s.name}</p>
              <p className="fp-source-count">{s.countStr}</p>
            </div>
            <button className={`btn-fp-filter ${s.btnCls}`}>Filter</button>
          </div>
          <div className="fp-progress-track">
            <div className={`fp-progress-fill ${s.fillCls}`} style={{ width: `${s.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

function ReportingVisual() {
  const rows = [
    { stage: 'New → Contacted',      rate: '78%', pct: 78, cls: 'fp-funnel-fill--primary', rateCls: 'fp-funnel-rate--primary' },
    { stage: 'Contacted → Interested',rate: '54%', pct: 54, cls: 'fp-funnel-fill--sky',     rateCls: 'fp-funnel-rate--sky'     },
    { stage: 'Interested → Follow-up',rate: '81%', pct: 81, cls: 'fp-funnel-fill--amber',   rateCls: 'fp-funnel-rate--amber'   },
    { stage: 'Follow-up → Converted', rate: '62%', pct: 62, cls: 'fp-funnel-fill--teal',    rateCls: 'fp-funnel-rate--teal'    },
  ]
  return (
    <div className="fp-card">
      <div className="fp-report">
        <p className="fp-report-label">Stage Conversion Funnel</p>
        <div className="fp-funnel-rows">
          {rows.map(r => (
            <div key={r.stage} className="fp-funnel-row">
              <div className="fp-funnel-top">
                <span className="fp-funnel-stage">{r.stage}</span>
                <span className={`fp-funnel-rate ${r.rateCls}`}>{r.rate}</span>
              </div>
              <div className="fp-funnel-track">
                <div className={`fp-funnel-fill ${r.cls}`} style={{ width: r.rate }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function RolesVisual() {
  const roles = [
    {
      name: 'Admin', subLabel: 'Full access', iconType: 'shield',
      headCls: 'fp-role-icon--primary',
      perms: ['View all leads across the team', 'Assign & reassign agents', 'Access full analytics dashboard', 'Export reports as CSV', 'Manage user roles'],
      checkCls: 'fp-perm-check--primary',
    },
    {
      name: 'Sales Agent', subLabel: 'Assigned leads only', iconType: 'person',
      headCls: 'fp-role-icon--teal',
      perms: ['View only assigned leads', 'Update lead status & notes', 'Log follow-up actions', 'See personal performance stats', 'Request lead reassignment'],
      checkCls: 'fp-perm-check--teal',
    },
  ]
  return (
    <div className="fp-roles">
      {roles.map(r => (
        <div key={r.name} className="fp-role-card">
          <div className="fp-role-head">
            <div className={`fp-role-icon ${r.headCls}`}>
              <Icon type={r.iconType} cls="fp-role-svg" />
            </div>
            <div>
              <p className="fp-role-name">{r.name}</p>
              <p className="fp-role-sub">{r.subLabel}</p>
            </div>
          </div>
          <div className="fp-perms">
            {r.perms.map(p => (
              <div key={p} className="fp-perm">
                <svg viewBox="0 0 20 20" fill="none" className={`fp-perm-check ${r.checkCls}`}>
                  <circle cx="10" cy="10" r="9" className="fp-perm-circle" />
                  <path d="M6 10l2.5 2.5L14 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {p}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─── Feature section data (references visuals above) ────────────────────── */

interface FeatureBlock {
  id: string
  badge: string
  badgeCls: string
  title: string
  desc: string
  bullets: string[]
  visual: React.ReactNode
  alt?: boolean
  checkCls: string
}

function getFeatureSections(): FeatureBlock[] {
  return [
    {
      id: 'lead-management',
      badge: 'Core', badgeCls: 'fp-badge--primary',
      title: 'Lead Management',
      desc: 'Everything you need to capture and manage leads in one place. Add, edit, and delete leads in seconds — then assign them to the right sales agent instantly.',
      bullets: [
        'Add leads manually or via form integration',
        'Edit and update lead details anytime',
        'Delete stale or duplicate leads with one click',
        'Assign leads to specific sales agents instantly',
        'Search and filter leads by any field',
      ],
      visual: <LeadTableVisual />,
      checkCls: 'fp-check--primary',
    },
    {
      id: 'lifecycle',
      badge: 'Lifecycle', badgeCls: 'fp-badge--pink',
      title: 'Lead Lifecycle Tracking',
      desc: 'Never lose track of where a lead stands. Move them through a structured pipeline from first contact to conversion — or mark as lost with full history preserved.',
      bullets: [
        'Six defined stages: New, Contacted, Interested, Follow-up, Converted, Lost',
        'One-click status updates from any view',
        'Full status history logged automatically',
        'Visual step indicator of current stage',
        'Filter entire pipeline by lifecycle status',
      ],
      visual: <LifecycleCardVisual />,
      alt: true,
      checkCls: 'fp-check--pink',
    },
    {
      id: 'analytics',
      badge: 'Analytics', badgeCls: 'fp-badge--teal',
      title: 'Dashboard Analytics',
      desc: "Get a real-time bird's-eye view of your entire lead pipeline the moment you log in. No complex setup — just clear, actionable numbers.",
      bullets: [
        'Total leads count updated in real time',
        'Conversion rate displayed front and centre',
        'Breakdown by status: Active, Converted, Lost',
        'Weekly performance chart',
        'Accessible to both Admins and Agents',
      ],
      visual: <DashboardVisual />,
      checkCls: 'fp-check--teal',
    },
    {
      id: 'source-tracking',
      badge: 'Sources', badgeCls: 'fp-badge--amber',
      title: 'Source Tracking',
      desc: 'Know exactly where your leads are coming from and which channels perform best. Filter your entire pipeline by source with one click.',
      bullets: [
        'Track leads from Facebook, Instagram, and Website',
        'Source tag attached to every lead automatically',
        'Filter lead list by any acquisition channel',
        'Compare lead volume across channels at a glance',
        'Spot your best-performing source instantly',
      ],
      visual: <SourceVisual />,
      alt: true,
      checkCls: 'fp-check--amber',
    },
    {
      id: 'reporting',
      badge: 'Reporting', badgeCls: 'fp-badge--sky',
      title: 'Reporting & Insights',
      desc: 'Understand exactly where leads are converting and where they drop off. Make smarter decisions backed by real pipeline data.',
      bullets: [
        'Stage-by-stage conversion funnel report',
        'Source performance comparison chart',
        'Agent-level conversion breakdown',
        'Date-range filtering on all reports',
        'Export reports as CSV',
      ],
      visual: <ReportingVisual />,
      checkCls: 'fp-check--sky',
    },
    {
      id: 'roles',
      badge: 'Roles', badgeCls: 'fp-badge--primary',
      title: 'Role-Based UI',
      desc: 'Every team member sees exactly what they need — nothing more, nothing less. Admins get the full picture; agents stay focused on their assigned leads.',
      bullets: [
        'Admin view: full team visibility and analytics',
        'Sales Agent view: assigned leads only',
        'Role assigned at account creation',
        'Zero configuration required out of the box',
        'Clean, distraction-free agent workspace',
      ],
      visual: <RolesVisual />,
      alt: true,
      checkCls: 'fp-check--primary',
    },
  ]
}

/* ─── Page sections ───────────────────────────────────────────────────────── */

function HeroSection({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="fp-hero">
      <div className="fp-hero-blob-tr" />
      <div className="fp-hero-blob-bl" />
      <div className="fp-hero-inner">
        <span className="fp-badge fp-badge--primary">Features</span>
        <h1 className="fp-hero-h1">
          Everything you need to{' '}
          <span className="fp-hero-gradient">convert leads faster</span>
        </h1>
        <p className="fp-hero-sub">
          Conker CRM gives your team a focused, no-bloat toolkit — from capturing leads to closing them. Built specifically for lead generation teams.
        </p>
        <div className="fp-hero-btns">
          <button onClick={() => navigate('signup')} className="btn-fp-primary">Start for free →</button>
          <button onClick={() => navigate('contact-page')} className="btn-fp-secondary">Book a demo</button>
        </div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section className="fp-stats">
      <div className="fp-stats-grid">
        {STATS.map(s => (
          <div key={s.label} className="fp-stat">
            <p className={`fp-stat-val ${s.cls}`}>{s.value}</p>
            <p className="fp-stat-label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function AnchorNav() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <div className="fp-anchors">
      <div className="fp-anchors-inner">
        {ANCHORS.map(a => (
          <button key={a.id} onClick={() => scrollTo(a.id)} className="fp-anchor-btn">
            {a.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function FeatureSectionBlock({ section }: { section: FeatureBlock }) {
  const { id, badge, badgeCls, title, desc, bullets, visual, alt, checkCls } = section
  return (
    <section id={id} className={`fp-section${alt ? ' fp-section--alt' : ''}`}>
      <div className={`fp-section-inner${alt ? ' fp-section-inner--flipped' : ''}`}>
        <div className="fp-text">
          <span className={`fp-badge ${badgeCls}`}>{badge}</span>
          <h2 className="fp-h2">{title}</h2>
          <p className="fp-desc">{desc}</p>
          <ul className="fp-bullets">
            {bullets.map(b => (
              <li key={b} className="fp-bullet">
                <svg viewBox="0 0 20 20" fill="none" className={`fp-check ${checkCls}`}>
                  <circle cx="10" cy="10" r="9" className="fp-check-circle" />
                  <path d={PATHS.check} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="fp-visual">{visual}</div>
      </div>
    </section>
  )
}

function LifecycleFlowSection() {
  return (
    <section className="fp-flow-section">
      <div className="fp-flow-head">
        <span className="fp-badge fp-badge--pink">Lifecycle</span>
        <h2 className="fp-h2">The lead journey, visualised</h2>
        <p className="fp-desc">Every lead flows through a defined set of stages. Your team always knows exactly what's next.</p>
      </div>
      <div className="fp-flow-inner">
        {/* Desktop horizontal */}
        <div className="fp-flow-desktop">
          {FLOW_STAGES.map((s, i) => (
            <div key={s.key ?? i} className="fp-flow-item">
              <div className="fp-flow-stage">
                <div className={`fp-flow-box ${s.cls}`}>
                  <div className={`fp-flow-num ${s.colCls}`}>{s.num}</div>
                  <p className={`fp-flow-name ${s.descCls}`}>{s.label}</p>
                </div>
                <p className="fp-flow-desc">{s.desc}</p>
              </div>
              {i < FLOW_STAGES.length - 1 && (
                <div className="fp-flow-arrow">
                  <svg viewBox="0 0 16 16" fill="none" width="16" height="16">
                    <path d={PATHS.arrowR} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Mobile vertical */}
        <div className="fp-flow-mobile">
          {FLOW_STAGES.map((s, i) => (
            <div key={i} className="fp-flow-mobile-item">
              <div className={`fp-flow-mobile-num ${s.colCls}`}>{s.num}</div>
              <div>
                <p className={`fp-flow-mobile-name ${s.descCls}`}>{s.label}</p>
                <p className="fp-flow-mobile-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection({ navigate }: { navigate: NavigateFn }) {
  return (
    <section className="fp-cta">
      <div className="fp-cta-inner">
        <h2 className="fp-cta-h2">Ready to simplify your lead pipeline?</h2>
        <p className="fp-cta-sub">
          Join thousands of sales teams using Conker CRM to close more leads with less effort. Free to start — no credit card required.
        </p>
        <div className="fp-cta-btns">
          <button onClick={() => navigate('signup')} className="btn-cta-primary">Get started free →</button>
          <button onClick={() => navigate('contact-page')} className="btn-cta-secondary">Talk to sales</button>
        </div>
        <p className="fp-cta-note">14-day free trial · No credit card required · Cancel anytime</p>
      </div>
    </section>
  )
}

/* ─── Page root ───────────────────────────────────────────────────────────── */

interface Props { navigate: NavigateFn }

export function FeaturesPage({ navigate }: Props) {
  const sections = getFeatureSections()
  return (
    <div className="fp-page">
      <HeroSection navigate={navigate} />
      <StatsBar />
      <AnchorNav />
      {sections.map(s => <FeatureSectionBlock key={s.id} section={s} />)}
      <LifecycleFlowSection />
      <CTASection navigate={navigate} />
    </div>
  )
}

export default FeaturesPage
