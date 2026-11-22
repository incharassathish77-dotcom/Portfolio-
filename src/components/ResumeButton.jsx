import { resumeUrl, resumeFileName } from '../data/resume'
import { DownloadIcon } from './Icons'
import '../styles/resume.css'

// Renders nothing until a resume PDF exists in src/assets/resume/.
// variant: 'nav' (compact, for the top bar) or 'solid' (large button for Contact).
export default function ResumeButton({ variant = 'solid', label = 'Resume' }) {
  if (!resumeUrl) return null
  return (
    <a
      className={`resume-btn resume-btn--${variant}`}
      href={resumeUrl}
      download={resumeFileName}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={variant === 'nav' ? 'Download resume (PDF)' : undefined}
      title="Download resume (PDF)"
    >
      <DownloadIcon width={18} height={18} />
      <span className="resume-btn__text">{label}</span>
    </a>
  )
}
