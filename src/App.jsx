import { useCallback, useMemo, useState } from 'react'
import { sections } from './data/sections'
import useTheme from './hooks/useTheme'
import useActiveSection from './hooks/useActiveSection'
import useScrollProgress from './hooks/useScrollProgress'
import Navbar from './components/Navbar'
import MenuPanel from './components/MenuPanel'
import BackToTop from './components/BackToTop'
import PlaceholderSection from './components/PlaceholderSection'
import Home from './sections/Home/Home'
import About from './sections/About/About'
import Journey from './sections/Journey/Journey'
import Strengths from './sections/Strengths/Strengths'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Hackathons from './sections/Hackathons/Hackathons'
import Education from './sections/Education/Education'
import Certifications from './sections/Certifications/Certifications'
import Hobbies from './sections/Hobbies/Hobbies'
import Goals from './sections/Goals/Goals'
import Contact from './sections/Contact/Contact'
import Footer from './components/Footer'

// As each phase is approved, swap its placeholder for the real component here.
const built = {
  home: Home, about: About, journey: Journey, strengths: Strengths, skills: Skills,
  projects: Projects, hackathons: Hackathons, education: Education,
  certifications: Certifications, hobbies: Hobbies, goals: Goals, contact: Contact,
}

export default function App() {
  const { theme, toggle } = useTheme()
  const ids = useMemo(() => sections.map((s) => s.id), [])
  const active = useActiveSection(ids)
  const { progress, scrolled, pastHero } = useScrollProgress()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <a className="skip-link" href="#about">Skip to content</a>
      <Navbar
        active={active}
        hidden={!pastHero}
        scrolled={scrolled}
        progress={progress}
        theme={theme}
        onToggleTheme={toggle}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <MenuPanel open={menuOpen} active={active} onClose={closeMenu} />

      <main>
        {sections.map((s, i) => {
          const Component = built[s.id]
          return Component ? <Component key={s.id} /> : <PlaceholderSection key={s.id} index={i} {...s} />
        })}
      </main>

      <Footer />

      <BackToTop visible={scrolled} />
    </>
  )
}
