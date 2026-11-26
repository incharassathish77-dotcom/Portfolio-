import { useLayoutEffect } from 'react'

// Scroll reveal: things fade up one after another as they come into view (once).
// Anything not listed here is never touched. Respects "reduce motion" (then nothing is hidden).
const SELECTORS = [
  '.shead > *', '.journey__head > *',
  '.about__inner > .about__kicker', '.about__inner > .about__title', '.about__tags > li',
  '.skills__grid > *', '.projects__grid > *', '.edu__path > *', '.exp__grid > *',
  '.cgroups > *', '.hobbies__row > *',
  '.journey__track-wrap', '.jpanel', '.rframe', '.resume__action',
  '.contact__inner > :not(.shead)',
]

export default function useScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nodes = [...document.querySelectorAll(`${SELECTORS.join(',')}, [data-reveal]`)]
    if (!nodes.length) return
    nodes.forEach((el) => el.setAttribute('data-reveal', el.getAttribute('data-reveal') || ''))

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.setAttribute('data-revealed', ''))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        // Everything that arrives together is staggered in page order, so it reads line by line.
        const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target)
        batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        let delay = 0
        batch.forEach((el) => {
          el.style.setProperty('--d', `${Math.min(delay, 1800)}ms`)
          el.setAttribute('data-revealed', '')
          delay += Number(el.getAttribute('data-reveal-step')) || 90
          io.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    nodes.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
