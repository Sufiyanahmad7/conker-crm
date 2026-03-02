interface Props { onClick: () => void }

export function AuthBrand({ onClick }: Props) {
  return (
    <button onClick={onClick} className="auth-brand-btn">
      <span className="auth-brand-logo">
        <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
          <circle cx="12" cy="12" r="4" fill="white" />
        </svg>
      </span>
      Conker<span className="brand-accent">CRM</span>
    </button>
  )
}
