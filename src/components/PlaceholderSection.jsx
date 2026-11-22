import '../styles/placeholder.css'

// Temporary stand-in for sections that are not built yet, so navigation works.
// Each one is replaced by a real section component in its own phase.
export default function PlaceholderSection({ id, label, blurb, index }) {
  return (
    <section id={id} className="placeholder" aria-labelledby={`${id}-title`}>
      <div className="container placeholder__inner">
        <span className="placeholder__num">{String(index + 1).padStart(2, '0')}</span>
        <h2 id={`${id}-title`} className="placeholder__title">{label}</h2>
        <p className="placeholder__text">{blurb}. This section is coming in a later phase.</p>
      </div>
    </section>
  )
}
