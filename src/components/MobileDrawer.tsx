import { BrandName } from './BrandName'
import type { NavigateFn } from '../types'

const links = [
  { id: 'home',     label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'pricing',  label: 'Pricing' },
  { id: 'contact',  label: 'Contact Us' },
]

interface Props { open: boolean; onClose: () => void; navigate: NavigateFn }

export function MobileDrawer({ open, onClose, navigate }: Props) {
  return (
    <>
      <div onClick={onClose} className={`drawer-overlay${open ? ' open' : ''}`} />
      <div className={`drawer-panel${open ? ' open' : ''}`}>
        <div className="drawer-head">
          <BrandName onClick={() => { navigate('home'); onClose() }} />
          <button onClick={onClose} className="drawer-close">
            <svg viewBox="0 0 24 24" fill="none" width="18" height="18">
              <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <nav className="drawer-nav">
          {links.map(link => (
            <button
              key={link.id}
              onClick={() => { navigate('home', link.id); onClose() }}
              className="drawer-link"
            >
              {link.label}
            </button>
          ))}
        </nav>
        <div className="drawer-foot">
          <button onClick={() => { navigate('login'); onClose() }} className="drawer-login">Log in</button>
          <button onClick={() => { navigate('signup'); onClose() }} className="drawer-signup">Get started free →</button>
        </div>
      </div>
    </>
  )
}
