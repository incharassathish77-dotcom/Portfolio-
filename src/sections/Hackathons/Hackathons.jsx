import { useState } from 'react'
import { experienceGroups } from '../../data/experiences'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import { ChevronDownIcon } from '../../components/Icons'
import './hackathons.css'

export default function Hackathons() {
  // One card open at a time; click the open card again to close it.
  const [openId, setOpenId] = useState(null)

  return (
    <section id="hackathons" className="section section--deep hackathons" aria-labelledby="hackathons-title">
      <div className="container">
        <SectionHeader id="hackathons-title" kicker="Hackathons and experience" title="Learning by taking part" />

        <div className="exp__grid">
          {experienceGroups.map((g) => {
            const open = openId === g.id
            return (
              <section key={g.id} className={`exp ${open ? 'is-open' : ''}`}>
                <h3 className="exp__heading">
                  <button
                    type="button" className="exp__toggle" id={`exp-btn-${g.id}`}
                    aria-expanded={open} aria-controls={`exp-panel-${g.id}`}
                    onClick={() => setOpenId(open ? null : g.id)}
                  >
                    <span className="exp__icon"><Glyph name={g.icon} size={22} /></span>
                    <span className="exp__title">{g.title}</span>
                    <span className="exp__chev" aria-hidden="true"><ChevronDownIcon /></span>
                  </button>
                </h3>

                <div id={`exp-panel-${g.id}`} role="region" aria-labelledby={`exp-btn-${g.id}`} className="exp__panel" inert={!open}>
                  <div className="exp__panel-inner">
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
                  </div>
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
