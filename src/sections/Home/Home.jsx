import { profile, socials } from '../../data/site'
import { aboutQuote } from '../../data/about'
import SocialLinks from '../../components/SocialLinks'
import PhotoFrame from '../../components/PhotoFrame'
import './home.css'

export default function Home() {
  return (
    <section id="home" className="home" aria-labelledby="home-name">
      <div className="home__grid container">
        <div className="home__copy">
          <h1 id="home-name" className="home__name" aria-label={profile.name}>
            {profile.nameLines.map((line, li) => (
              <span key={line} className={`home__name-line home__name-line--${li + 1}`} aria-hidden="true">
                {[...line].map((ch, i) => (
                  <span key={i} className="home__letter" style={{ '--d': `${(li * 7 + i) * 55 + 150}ms` }}>
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="home__role">
            <span>{profile.subtitle[0]}</span>
            <span className="home__role-sep" aria-hidden="true">|</span>
            <span>{profile.subtitle[1]}</span>
          </p>

          <SocialLinks items={socials} className="home__social" />

          <div className="home__foot">
            <p className="home__status">
              <span className="home__pulse" aria-hidden="true" />
              {profile.status}
            </p>
            <blockquote className="home__quote">“{aboutQuote.text}”</blockquote>
          </div>
        </div>

        <div className="home__visual">
          <PhotoFrame name={profile.name} />
        </div>
      </div>
    </section>
  )
}
