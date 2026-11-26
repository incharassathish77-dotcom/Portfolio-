import { topBarLinks } from '../data/sections'
import ThemeToggle from './ThemeToggle'
import ResumeButton from './ResumeButton'
import Logo from './Logo'
import { useEffect, useRef } from 'react'
import scrollToSection from './scrollTo'
import '../styles/navbar.css'

export default function Navbar({ active, scrolled, progress, theme, onToggleTheme, hidden }) {
  const links = topBarLinks
  const linksRef = useRef(null)

  // On small screens the links scroll sideways: keep the active one in view (sideways only, never the page).
  useEffect(() => {
    const row = linksRef.current
    const el = row?.querySelector('.navbar__link.is-active')
    if (!row || !el || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${hidden ? 'navbar--hidden' : ''}`} inert={hidden}>
      <div className="navbar__inner container">
        <a
          className="navbar__brand"
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
          aria-label="Inchara S S, back to top"
        >
          <Logo className="navbar__logo" />
          <span className="navbar__brand-text">Portfolio</span>
        </a>

        <nav className="navbar__links" aria-label="Primary" ref={linksRef}>
          {links.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`navbar__link ${active === s.id ? 'is-active' : ''}`}
              aria-current={active === s.id ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); scrollToSection(s.id) }}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <ResumeButton variant="nav" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}
