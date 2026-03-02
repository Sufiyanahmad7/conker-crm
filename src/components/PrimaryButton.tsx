import { ReactNode } from 'react'

interface Props {
  onClick?: () => void
  children: ReactNode
  full?: boolean
  type?: 'button' | 'submit'
}

export function PrimaryButton({ onClick, children, full = false, type = 'button' }: Props) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn-primary${full ? ' full' : ''}`}
    >
      {children}
    </button>
  )
}
