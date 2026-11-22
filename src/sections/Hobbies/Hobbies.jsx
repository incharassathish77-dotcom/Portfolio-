import { hobbies } from '../../data/interests'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import './hobbies.css'

export default function Hobbies() {
  return (
    <section id="hobbies" className="section hobbies" aria-labelledby="hobbies-title">
      <div className="container">
        <SectionHeader id="hobbies-title" kicker="Hobbies and interests" title="Life beyond the screen"
          lead="What keeps my mind curious and my hands busy when I am not coding." />
        <ul className="hobbies__row">
          {hobbies.map((h) => (
            <li key={h.title} className="hobby">
              <span className="hobby__icon"><Glyph name={h.icon} size={30} /></span>
              <span className="hobby__title">{h.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
