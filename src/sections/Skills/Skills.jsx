import { skillGroups } from '../../data/skills'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section section--deep skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader id="skills-title" kicker="Technical skills" title="What I work with"
          lead="Grouped by what I use them for. I list what I know and what I am still learning, without scores." />
        <div className="skills__grid">
          {skillGroups.map((g) => (
            <article key={g.id} className={`skillbox skillbox--${g.size}`}>
              <header className="skillbox__head">
                <span className="skillbox__icon"><Glyph name={g.icon} size={22} /></span>
                <div>
                  <h3 className="skillbox__title">{g.title}</h3>
                  {g.note && <p className="skillbox__note">{g.note}</p>}
                </div>
              </header>
              <ul className="skillbox__items">
                {g.items.map((it) => (
                  <li key={it.name} className={`skillchip ${it.primary ? 'is-primary' : ''}`}>{it.name}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
