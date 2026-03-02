import { ReactNode } from 'react'

interface Props { children: ReactNode }

export function AuthCard({ children }: Props) {
  return (
    <div className="auth-page">
      <div className="auth-blob-tr" />
      <div className="auth-blob-bl" />
      <div className="auth-wrap">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  )
}
