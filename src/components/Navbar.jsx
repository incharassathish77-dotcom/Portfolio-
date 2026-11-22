import { sections, topBarLinks } from '../data/sections'
import ThemeToggle from './ThemeToggle'
import ResumeButton from './ResumeButton'
import { MenuIcon } from './Icons'
import scrollToSection from './scrollTo'
import '../styles/navbar.css'

export default function Navbar({ active, scrolled, progress, theme, onToggleTheme, onOpenMenu, hidden }) {
  const links = topBarLinks.map((id) => sections.find((s) => s.id === id))

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${hidden ? 'navbar--hidden' : ''}`} inert={hidden}>
      <div className="navbar__inner container">
        <a
          className="navbar__brand"
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollToSection('home') }}
          aria-label="Inchara S S, back to top"
        >
          <span className="navbar__logo">IS</span>
          <span className="navbar__brand-text">Portfolio</span>
        </a>

        <nav className="navbar__links" aria-label="Primary">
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
          <button type="button" className="navbar__menu-btn" onClick={onOpenMenu} aria-haspopup="dialog">
            <MenuIcon />
            <span>Menu</span>
          </button>
        </div>
      </div>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}
