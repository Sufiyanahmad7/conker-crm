// src/pages/ContactPage.tsx — zero inline styles
import { useState } from 'react'
import { PrimaryButton } from '../components/PrimaryButton'
import type { NavigateFn } from '../types'

interface Props { navigate: NavigateFn }
interface FormState { name: string; email: string; company: string; subject: string; message: string }

const CONTACT_INFO = [
  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title: 'Email us',       val: 'hello@conkercrm.io', iconCls: 'contact-info-icon--primary' },
  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',                                                            title: 'Response time', val: 'Within 24 hours',    iconCls: 'contact-info-icon--teal'    },
  { icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z', title: 'Live chat', val: 'Mon–Fri 9am–6pm', iconCls: 'contact-info-icon--pink' },
]

function TextField({ label, type = 'text', placeholder, value, focused, onChange, onFocus, onBlur }: {
  label: string; type?: string; placeholder: string; value: string
  focused: boolean; onChange: (v: string) => void; onFocus: () => void; onBlur: () => void
}) {
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)} onFocus={onFocus} onBlur={onBlur}
        className={`field-input${focused ? ' focused' : ''}`}
      />
    </div>
  )
}

export function ContactPage({ navigate }: Props) {
  const [form, setForm] = useState<FormState>({ name: '', email: '', company: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [err,  setErr]  = useState('')
  const [foc,  setFoc]  = useState('')

  const set = (k: keyof FormState) => (v: string) => setForm(f => ({ ...f, [k]: v }))
  const focus = (k: string) => () => setFoc(k)
  const blur  = () => setFoc('')

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) { setErr('Please fill name, email and message.'); return }
    setErr(''); setSent(true)
  }

  const reset = () => {
    setSent(false)
    setForm({ name: '', email: '', company: '', subject: '', message: '' })
  }

  return (
    <div className="contact-page">
      <div className="contact-page-inner">
        <button onClick={() => navigate('home')} className="btn-back">
          <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
            <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to home
        </button>

        <div className="contact-page-head">
          <span className="section-badge contact-badge-teal">Contact Us</span>
          <h1 className="contact-page-h1">Let's start a conversation</h1>
          <p className="contact-page-sub">Have questions, feedback, or want a demo? We'd love to hear from you.</p>
        </div>

        {sent ? (
          <div className="contact-success">
            <div className="contact-success-icon">
              <svg viewBox="0 0 24 24" fill="none" width="30" height="30">
                <path d="M5 12l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="contact-success-h3">Message sent!</h3>
            <p className="contact-success-p">We'll get back to you within 24 hours.</p>
            <button onClick={reset} className="btn-send-another">Send another</button>
          </div>
        ) : (
          <div className="contact-form-card">
            {err && <div className="auth-error">{err}</div>}
            <div className="form-row">
              <TextField label="Full name"  placeholder="Jane Doe"          value={form.name}    focused={foc==='name'}    onChange={set('name')}    onFocus={focus('name')}    onBlur={blur} />
              <TextField label="Work email" type="email" placeholder="you@company.com" value={form.email}   focused={foc==='email'}   onChange={set('email')}   onFocus={focus('email')}   onBlur={blur} />
            </div>
            <div className="form-row">
              <TextField label="Company" placeholder="Acme Inc."     value={form.company} focused={foc==='company'} onChange={set('company')} onFocus={focus('company')} onBlur={blur} />
              <TextField label="Subject" placeholder="Demo request"  value={form.subject} focused={foc==='subject'} onChange={set('subject')} onFocus={focus('subject')} onBlur={blur} />
            </div>
            <div className="field">
              <label className="field-label">Message</label>
              <textarea
                rows={5} placeholder="Tell us how we can help..."
                value={form.message} onChange={e => set('message')(e.target.value)}
                onFocus={focus('message')} onBlur={blur}
                className={`field-textarea${foc==='message' ? ' focused' : ''}`}
              />
            </div>
            <PrimaryButton full onClick={handleSubmit}>
              <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Send message
            </PrimaryButton>
          </div>
        )}

        <div className="contact-info-grid">
          {CONTACT_INFO.map(info => (
            <div key={info.title} className="contact-info-card">
              <div className={`contact-info-icon ${info.iconCls}`}>
                <svg viewBox="0 0 24 24" fill="none" width="17" height="17">
                  <path d={info.icon} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="contact-info-label">{info.title}</p>
                <p className="contact-info-val">{info.val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
