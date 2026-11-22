import { GitHubIcon, LinkedInIcon, LeetCodeIcon, MailIcon } from './Icons'
import '../styles/social.css'

const iconMap = { github: GitHubIcon, linkedin: LinkedInIcon, leetcode: LeetCodeIcon, email: MailIcon }

export default function SocialLinks({ items, className = '' }) {
  return (
    <ul className={`social ${className}`} aria-label="Social accounts">
      {items.map(({ id, label, href }) => {
        const Icon = iconMap[id]
        const external = !href.startsWith('mailto:')
        return (
          <li key={id}>
            <a
              className="social__link"
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
