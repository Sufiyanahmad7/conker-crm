// src/pages/SignupPage.tsx — zero inline styles
import { useState } from 'react'
import { AuthCard }      from '../components/AuthCard'
import { AuthBrand }     from '../components/AuthBrand'
import { FormField }     from '../components/FormField'
import { PrimaryButton } from '../components/PrimaryButton'
import type { NavigateFn } from '../types'

interface Props { navigate: NavigateFn }

export function SignupPage({ navigate }: Props) {
  const [name,  setName]  = useState('')
  const [email, setEmail] = useState('')
  const [pass,  setPass]  = useState('')
  const [agree, setAgree] = useState(false)
  const [err,   setErr]   = useState('')

  const handleSubmit = () => {
    if (!name || !email || !pass) { setErr('Please fill in all fields.'); return }
    if (!agree) { setErr('Please accept the terms to continue.'); return }
    setErr('')
    alert('Account created! (demo)')
  }

  return (
    <AuthCard>
      <div className="auth-head">
        <AuthBrand onClick={() => navigate('home')} />
        <p className="auth-sub">Create your free account — no credit card needed</p>
      </div>

      <div className="trial-badge">
        <span>✦ Free 14-day trial included</span>
      </div>

      {err && <div className="auth-error">{err}</div>}

      <FormField label="Full name"   placeholder="Jane Doe"             value={name}  onChange={setName}  />
      <FormField label="Work email"  type="email"    placeholder="you@company.com"    value={email} onChange={setEmail} />
      <FormField label="Password"    type="password" placeholder="Min. 8 characters"  value={pass}  onChange={setPass}  />

      <label className="terms-row">
        <div
          onClick={() => setAgree(a => !a)}
          className={`checkbox${agree ? ' checked' : ''}`}
        >
          {agree && (
            <svg viewBox="0 0 16 16" fill="none" width="11" height="11">
              <path d="M3 8l3 3 7-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <span className="terms-text">
          I agree to the{' '}
          <span className="terms-link">Terms of Service</span>
          {' '}and{' '}
          <span className="terms-link">Privacy Policy</span>
        </span>
      </label>

      <PrimaryButton full onClick={handleSubmit}>Create free account →</PrimaryButton>

      <p className="auth-footer-text">
        Already have an account?{' '}
        <button onClick={() => navigate('login')} className="btn-text-link">Sign in</button>
      </p>
    </AuthCard>
  )
}
