import { skillGroups } from '../../data/skills'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section section--deep skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader id="skills-title" title="What I Work With" />
        <div className="skills__grid">
          {skillGroups.map((g) => (
            <article key={g.id} className="skillbox">
              <header className="skillbox__head">
                <span className="skillbox__icon"><Glyph name={g.icon} size={22} /></span>
                <h3 className="skillbox__title">{g.title}</h3>
              </header>
              <ul className="skillbox__items">
                {g.items.map((name) => <li key={name} className="skillchip">{name}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
