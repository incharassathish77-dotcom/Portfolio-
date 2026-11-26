import { profile, socials } from '../../data/site'
import SocialLinks from '../../components/SocialLinks'
import { resumeUrl } from '../../data/resume'
import PhotoFrame from '../../components/PhotoFrame'
import './home.css'

export default function Home() {
  return (
    <section id="home" className="home" aria-labelledby="home-name">
      <div className="home__grid container">
        <div className="home__copy">
          <p className="home__status">
            <span className="home__pulse" aria-hidden="true" />
            {profile.status}
          </p>

          <h1 id="home-name" className="home__name" aria-label={profile.name}>
            {profile.nameLines.map((line, li) => (
              <span key={line} className="home__name-line" aria-hidden="true">
                {[...line].map((ch, i) => (
                  <span key={i} className="home__letter" style={{ '--d': `${(li * 7 + i) * 55 + 150}ms` }}>
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="home__role">{profile.subtitle}</p>

          <SocialLinks
            items={resumeUrl ? [...socials, { id: 'resume', label: 'Resume (PDF)', href: resumeUrl }] : socials}
            className="home__social"
          />
        </div>

        <div className="home__visual">
          <PhotoFrame name={profile.name} />
        </div>
      </div>
    </section>
  )
}
