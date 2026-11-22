import { useState } from 'react'
import { aboutIntro, aboutAnswers, aboutFacts, aboutQuote } from '../../data/about'
import './about.css'

export default function About() {
  const [activeId, setActiveId] = useState(aboutAnswers[0].id)
  const current = aboutAnswers.find((a) => a.id === activeId)

  // Arrow-key navigation between tabs
  const onKeyDown = (e, index) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) return
    e.preventDefault()
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1
    const next = (index + dir + aboutAnswers.length) % aboutAnswers.length
    setActiveId(aboutAnswers[next].id)
    document.getElementById(`about-tab-${aboutAnswers[next].id}`)?.focus()
  }

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <header className="about__head">
          <p className="about__kicker">About me</p>
          <h2 id="about-title" className="about__title">{aboutIntro.title}</h2>
          <p className="about__lead">{aboutIntro.lead}</p>
        </header>

        <div className="about__qa">
          <div className="about__tabs" role="tablist" aria-label="Get to know me" aria-orientation="vertical">
            {aboutAnswers.map((a, i) => (
              <button
                key={a.id}
                id={`about-tab-${a.id}`}
                type="button"
                role="tab"
                aria-selected={activeId === a.id}
                aria-controls="about-panel"
                tabIndex={activeId === a.id ? 0 : -1}
                className={`about__tab ${activeId === a.id ? 'is-active' : ''}`}
                onClick={() => setActiveId(a.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {a.question}
              </button>
            ))}
          </div>

          <div id="about-panel" role="tabpanel" aria-labelledby={`about-tab-${activeId}`} className="about__panel">
            <p key={activeId} className="about__answer">{current.answer}</p>
          </div>
        </div>

        <aside className="about__side">
          <dl className="about__facts">
            {aboutFacts.map((f) => (
              <div key={f.label} className="about__fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <figure className="about__quote">
            <blockquote>{aboutQuote.text}</blockquote>
            <figcaption>{aboutQuote.note}</figcaption>
          </figure>
        </aside>
      </div>
    </section>
  )
}
