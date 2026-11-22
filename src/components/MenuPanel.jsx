import { useEffect, useRef } from 'react'
import { sections } from '../data/sections'
import { CloseIcon } from './Icons'
import scrollToSection from './scrollTo'
import '../styles/menu.css'

// Full-screen "Where would you like to go?" navigator.
export default function MenuPanel({ open, active, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prevFocus?.focus?.()
    }
  }, [open, onClose])

  const go = (id) => {
    onClose()
    // wait for the panel to unlock body scroll
    setTimeout(() => scrollToSection(id), 60)
  }

  return (
    <div
      className={`menu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="menu__backdrop" onClick={onClose} />
      <div className="menu__sheet">
        <div className="menu__head">
          <h2 className="menu__title">Where would you like to go?</h2>
          <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>
        <ol className="menu__list">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`menu__item ${active === s.id ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); go(s.id) }}
              >
                <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu__label">{s.label}</span>
                <span className="menu__blurb">{s.blurb}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
