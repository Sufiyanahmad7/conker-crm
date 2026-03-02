import { useRef, useState } from 'react'
import { Navbar }        from './components/Navbar'
import { MobileDrawer }  from './components/MobileDrawer'
import { HomePage }      from './pages/HomePage'
import { LoginPage }     from './pages/LoginPage'
import { SignupPage }    from './pages/SignupPage'
import { ContactPage }   from './pages/ContactPage'
import { FeaturesPage }  from './pages/FeaturesPage'
import { useScrolled }      from './hooks/useScrolled'
import { useActiveSection } from './hooks/useActiveSection'
import type { PageId, NavigateFn } from './types'

const SECTION_IDS = ['home', 'features', 'pricing', 'contact']

export default function App() {
  const [page,     setPage]     = useState<PageId>('home')
  const [menuOpen, setMenuOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const scrolled     = useScrolled(containerRef)
  const active       = useActiveSection(
    SECTION_IDS,
    page === 'home' ? containerRef : { current: null }
  )

  const navigate: NavigateFn = (target, sectionId) => {
    setPage(target)
    if (target === 'home' && sectionId) {
      setTimeout(() => {
        const el = containerRef.current?.querySelector<HTMLElement>(`#${sectionId}`)
        el?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      containerRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }

  return (
    <div ref={containerRef} className="app-root">
      <Navbar
        scrolled={scrolled}
        active={active}
        onHamburger={() => setMenuOpen(true)}
        navigate={navigate}
        page={page}
      />
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} navigate={navigate} />

      {page === 'home'          && <HomePage      navigate={navigate} />}
      {page === 'login'         && <LoginPage     navigate={navigate} />}
      {page === 'signup'        && <SignupPage    navigate={navigate} />}
      {page === 'contact-page'  && <ContactPage   navigate={navigate} />}
      {page === 'features-page' && <FeaturesPage  navigate={navigate} />}
    </div>
  )
}
