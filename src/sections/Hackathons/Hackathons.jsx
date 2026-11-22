import { experienceGroups } from '../../data/experiences'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './hackathons.css'

export default function Hackathons() {
  return (
    <section id="hackathons" className="section section--deep hackathons" aria-labelledby="hackathons-title">
      <div className="container">
        <SectionHeader id="hackathons-title" kicker="Hackathons and experiences" title="Learning by taking part"
          lead="Competitions, contests and workshops where I tested what I know and picked up what I did not." />
        <div className="exp__grid">
          {experienceGroups.map((g) => (
            <section key={g.id} className="exp" aria-labelledby={`exp-${g.id}`}>
              <h3 id={`exp-${g.id}`} className="exp__head">
                <span className="exp__icon"><Glyph name={g.icon} size={22} /></span>
                {g.title}
              </h3>
              <ul className="exp__list">
                {g.items.map((it) => (
                  <li key={it.name} className="exp__item">
                    <p className="exp__name">{it.name}</p>
                    <p className="exp__detail">{it.detail}</p>
                    {it.project && (
                      <div className="exp__project">
                        <p className="exp__project-name">Project: {it.project.name}</p>
                        <p className="exp__detail">{it.project.text}</p>
                        <p className="exp__links">
                          {it.project.links.map((l) => (
                            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
                          ))}
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
