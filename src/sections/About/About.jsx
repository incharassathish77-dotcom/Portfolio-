import { aboutIntro, aboutParagraph, strengthTags } from '../../data/about'
import './about.css'

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="container about__inner">
        <p className="about__kicker">About me</p>
        <h2 id="about-title" className="about__title">{aboutIntro.title}</h2>

        <p className="about__text">
          {aboutParagraph.split(/(?<=[.!?])\s+/).map((sentence) => (
            <span key={sentence} data-reveal data-reveal-step="260">{sentence} </span>
          ))}
        </p>

        <ul className="about__tags" aria-label="My strengths">
          {strengthTags.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>

      </div>
    </section>
  )
}
