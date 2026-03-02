interface Props { onClick: () => void }

export function BrandName({ onClick }: Props) {
  return (
    <button onClick={onClick} className="brand-btn">
      <span className="brand-logo">
        <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
          <circle cx="12" cy="12" r="4" fill="white" />
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="white" opacity="0.4" />
        </svg>
      </span>
      Conker<span className="brand-accent">CRM</span>
    </button>
  )
}
