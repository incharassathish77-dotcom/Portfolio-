import { education } from '../../data/education'
import SectionHeader from '../../components/SectionHeader'
import './education.css'

export default function Education() {
  return (
    <section id="education" className="section section--deep education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeader id="education-title" kicker="Educational journey" title="From school to engineering"
          lead="Three institutions, each one a step up: where I built my basics, found my interest in computers, and began engineering." />

        <ol className="edu__path">
          {education.map((e, i) => (
            <li key={e.id} className={`edu edu--${i + 1}`}>
              <div className="edu__step" aria-hidden="true">
                <span className="edu__num">{i + 1}</span>
                {i < education.length - 1 && <span className="edu__link" />}
              </div>
              <article className="edu__card">
                <div className="edu__media">
                  <img src={e.image} alt={`${e.name}, ${e.place}`} loading="lazy" />
                  <span className="edu__stage">{e.stage}</span>
                </div>
                <div className="edu__body">
                  <p className="edu__period">{e.period}</p>
                  <h3 className="edu__name">{e.name}</h3>
                  <p className="edu__place">{e.place}</p>
                  <p className="edu__level">{e.level}</p>
                  <ul className="edu__facts">
                    {e.facts.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
