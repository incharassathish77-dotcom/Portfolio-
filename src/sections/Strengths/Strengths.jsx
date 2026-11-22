import { strengths } from '../../data/strengths'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './strengths.css'

export default function Strengths() {
  return (
    <section id="strengths" className="section strengths" aria-labelledby="strengths-title">
      <div className="container">
        <SectionHeader id="strengths-title" kicker="My strengths" title="How I think, learn and work"
          lead="The habits I rely on whether I am solving a problem, learning something new or working with a team." />
        <ul className="strengths__grid">
          {strengths.map((s, i) => (
            <li key={s.title} className={`strength ${i === 0 ? 'strength--lead' : ''} ${i === strengths.length - 1 && strengths.length % 2 === 0 ? 'strength--wide' : ''}`}>
              <span className="strength__icon"><Glyph name={s.icon} size={26} /></span>
              <h3 className="strength__title">{s.title}</h3>
              <p className="strength__text">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
