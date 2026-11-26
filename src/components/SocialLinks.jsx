import { GitHubIcon, LinkedInIcon, LeetCodeIcon, MailIcon, FileIcon } from './Icons'
import { resumeFileName } from '../data/resume'
import '../styles/social.css'

const iconMap = { github: GitHubIcon, linkedin: LinkedInIcon, leetcode: LeetCodeIcon, email: MailIcon, resume: FileIcon }

export default function SocialLinks({ items, className = '' }) {
  return (
    <ul className={`social ${className}`} aria-label="Social accounts">
      {items.map(({ id, label, href }) => {
        const Icon = iconMap[id]
        const external = !href.startsWith('mailto:')
        const isResume = id === 'resume'
        return (
          <li key={id}>
            <a
              className="social__link"
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(isResume ? { download: resumeFileName } : {})}
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
