import { useRef } from 'react'
import { PinIcon } from './Icons'
import '../styles/photo.css'

// Auto-detects your photo: drop a file named "profile.jpg" (or .jpeg/.png/.webp)
// into src/assets/images/ and it appears here. No code change needed.
const found = import.meta.glob('../assets/images/profile.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const photoSrc = Object.values(found)[0]

export default function PhotoFrame({ name, location, chips }) {
  const frameRef = useRef(null)

  // Gentle pointer tilt (desktop only, disabled for reduced motion)
  const onMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (e.pointerType !== 'mouse') return
    const el = frameRef.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${x * 8}deg`)
    el.style.setProperty('--rx', `${-y * 6}deg`)
  }
  const onLeave = () => {
    frameRef.current.style.setProperty('--ry', '0deg')
    frameRef.current.style.setProperty('--rx', '0deg')
  }

  return (
    <div className="photo" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="photo__arch photo__arch--outline" aria-hidden="true" />
      <div className="photo__arch photo__arch--fill" aria-hidden="true" />

      <div className="photo__frame" ref={frameRef}>
        {photoSrc ? (
          <img className="photo__img" src={photoSrc} alt={`Portrait of ${name}`} />
        ) : (
          <div className="photo__placeholder" role="img" aria-label="Photo placeholder">
            <svg viewBox="0 0 200 250" aria-hidden="true">
              <circle cx="100" cy="95" r="38" />
              <path d="M30 250c0-52 31-82 70-82s70 30 70 82z" />
            </svg>
            <p>
              Add your photo as
              <br />
              <code>src/assets/images/profile.jpg</code>
            </p>
          </div>
        )}
      </div>

      {location && (
        <span className="photo__chip photo__chip--top">
          <PinIcon width={16} height={16} />
          {location}
        </span>
      )}
      {chips?.[0] && <span className="photo__chip photo__chip--mid">{chips[0]}</span>}
      {chips?.[1] && <span className="photo__chip photo__chip--bottom">{chips[1]}</span>}
    </div>
  )
}
