import { careerPaths, ambitions } from '../../data/interests'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './goals.css'

export default function Goals() {
  return (
    <section id="goals" className="section section--deep goals" aria-labelledby="goals-title">
      <div className="container">
        <SectionHeader id="goals-title" kicker="Future goals" title="Where I am heading"
          lead="The roles I am working towards and the things I want to explore along the way." />

        <div className="goals__layout">
          <div className="goals__paths">
            <h3 className="goals__sub">Career paths I am aiming for</h3>
            <ul className="paths">
              {careerPaths.map((p) => (
                <li key={p.title} className="path">
                  <span className="path__icon"><Glyph name={p.icon} size={24} /></span>
                  <span className="path__title">{p.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="goals__ambitions">
            <h3 className="goals__sub">What I want to explore</h3>
            <ul className="ambitions">
              {ambitions.map((a) => (
                <li key={a.text} className="ambition">
                  <span className="ambition__icon"><Glyph name={a.icon} size={20} /></span>
                  {a.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
