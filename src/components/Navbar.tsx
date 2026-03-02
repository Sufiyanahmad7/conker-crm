import { BrandName } from './BrandName'
import { FeaturesDropdown } from './FeaturesDropdown'
import type { NavigateFn, PageId } from '../types'

interface NavBtnProps { label: string; sectionId: string; isActive: boolean; navigate: NavigateFn }

function NavBtn({ label, sectionId, isActive, navigate }: NavBtnProps) {
  return (
    <button
      onClick={() => navigate('home', sectionId)}
      className={`nav-btn${isActive ? ' active' : ''}`}
    >
      {label}
    </button>
  )
}

interface NavbarProps {
  scrolled: boolean
  active: string
  onHamburger: () => void
  navigate: NavigateFn
  page: PageId
}

export function Navbar({ scrolled, active, onHamburger, navigate, page }: NavbarProps) {
  const isHome = page === 'home'
  return (
    <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner">
        <BrandName onClick={() => navigate('home')} />

        <nav className="desktop-nav desk-nav">
          <NavBtn label="Home"       sectionId="home"    isActive={isHome && active === 'home'}    navigate={navigate} />
          <FeaturesDropdown onNavigate={navigate} />
          <NavBtn label="Pricing"    sectionId="pricing" isActive={isHome && active === 'pricing'} navigate={navigate} />
          <NavBtn label="Contact Us" sectionId="contact" isActive={isHome && active === 'contact'} navigate={navigate} />
        </nav>

        <div className="auth-btns desk-only">
          <button onClick={() => navigate('login')}  className="btn-login">Log in</button>
          <button onClick={() => navigate('signup')} className="btn-signup">Get started free →</button>
        </div>

        <button onClick={onHamburger} className="ham-btn">
          <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
            <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  )
}
