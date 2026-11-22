import { ArrowUpIcon } from './Icons'
import scrollToSection from './scrollTo'
import '../styles/backtotop.css'

export default function BackToTop({ visible }) {
  return (
    <button
      type="button"
      className={`back-top ${visible ? 'is-visible' : ''}`}
      onClick={() => scrollToSection('home')}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUpIcon />
    </button>
  )
}
