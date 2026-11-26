import { useMemo } from 'react'
import { sections } from './data/sections'
import useTheme from './hooks/useTheme'
import useActiveSection from './hooks/useActiveSection'
import useScrollProgress from './hooks/useScrollProgress'
import useScrollReveal from './hooks/useScrollReveal'
import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import PlaceholderSection from './components/PlaceholderSection'
import Home from './sections/Home/Home'
import About from './sections/About/About'
import Journey from './sections/Journey/Journey'
import Skills from './sections/Skills/Skills'
import Projects from './sections/Projects/Projects'
import Hackathons from './sections/Hackathons/Hackathons'
import Education from './sections/Education/Education'
import Certifications from './sections/Certifications/Certifications'
import Hobbies from './sections/Hobbies/Hobbies'
import Resume from './sections/Resume/Resume'
import Contact from './sections/Contact/Contact'
import Footer from './components/Footer'

// As each phase is approved, swap its placeholder for the real component here.
const built = {
  home: Home, about: About, education: Education, skills: Skills, projects: Projects,
  hackathons: Hackathons, certifications: Certifications, journey: Journey,
  hobbies: Hobbies, resume: Resume, contact: Contact,
}

export default function App() {
  const { theme, toggle } = useTheme()
  const ids = useMemo(() => sections.map((s) => s.id), [])
  const active = useActiveSection(ids)
  const { progress, scrolled, pastHero } = useScrollProgress()
  useScrollReveal()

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
      />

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
