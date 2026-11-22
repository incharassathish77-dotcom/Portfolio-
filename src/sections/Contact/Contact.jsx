import { socials } from '../../data/site'
import SectionHeader from '../../components/SectionHeader'
import SocialLinks from '../../components/SocialLinks'
import ResumeButton from '../../components/ResumeButton'
import './contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__inner">
        <SectionHeader id="contact-title" kicker="Contact" title="Let’s connect"
          lead="I am open to collaborations and internship opportunities. If you have an idea, a project or a role in mind, I would love to hear from you." />
        <SocialLinks items={socials} className="contact__social" />
        <div className="contact__resume"><ResumeButton variant="solid" label="Download Resume" /></div>
      </div>
    </section>
  )
}
