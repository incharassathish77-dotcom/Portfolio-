import { useCallback, useEffect, useRef, useState } from 'react'
import { certGroups } from '../../data/certifications'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import { CloseIcon, ArrowUpIcon } from '../../components/Icons'
import './certifications.css'

export default function Certifications() {
  // viewer = { group index, certificate index } or null
  const [viewer, setViewer] = useState(null)
  const closeRef = useRef(null)
  const lastTrigger = useRef(null)
  const touchX = useRef(null)

  const group = viewer ? certGroups[viewer.g] : null
  const cert = group ? group.items[viewer.i] : null

  const openAt = (g, i, el) => { lastTrigger.current = el; setViewer({ g, i }) }
  const close = useCallback(() => setViewer(null), [])
  const step = useCallback((d) => {
    setViewer((v) => {
      if (!v) return v
      const n = certGroups[v.g].items.length
      return { ...v, i: (v.i + d + n) % n }
    })
  }, [])

  useEffect(() => {
    if (!viewer) return
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [viewer === null, close, step]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (!viewer) lastTrigger.current?.focus?.() }, [viewer])

  const multi = group && group.items.length > 1

  return (
    <section id="certifications" className="section section--deep certs" aria-labelledby="certs-title">
      <div className="container">
        <SectionHeader id="certs-title" kicker="Certifications" title="Courses and programmes completed"
          lead="Related certificates are grouped together. Open a group to flip through every certificate in it." />

        <ul className="cgroups">
          {certGroups.map((g, gi) => (
            <li key={g.id} className="cgroup">
              <button type="button" className="cgroup__cover" onClick={(e) => openAt(gi, 0, e.currentTarget)}
                aria-label={`View ${g.title} certificates (${g.items.length})`}>
                <span className="cstack" aria-hidden="true">
                  {g.items.slice(0, 3).map((c, k) => (
                    <img key={c.id} src={c.image} alt="" loading="lazy" className={`cstack__img cstack__img--${k}`} />
                  ))}
                </span>
                <span className="cgroup__count">{g.items.length} {g.items.length === 1 ? 'certificate' : 'certificates'}</span>
                <span className="cgroup__zoom"><Glyph name="search" size={18} /></span>
              </button>

              <div className="cgroup__body">
                <p className="cgroup__issuer">{g.issuer}</p>
                <h3 className="cgroup__title">{g.title}</h3>
                <p className="cgroup__summary">{g.summary}</p>
                <ul className="cgroup__items">
                  {g.items.map((c, ci) => (
                    <li key={c.id}>
                      <button type="button" className="citem" onClick={(e) => openAt(gi, ci, e.currentTarget)}>
                        <Glyph name="cert" size={18} />
                        <span className="citem__text">
                          <span className="citem__title">{c.title}</span>
                          <span className="citem__date">{c.date}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {viewer && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${group.title} certificates`}>
          <div className="lightbox__backdrop" onClick={close} />
          <figure
            className="lightbox__fig"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
            onTouchEnd={(e) => {
              if (touchX.current == null || !multi) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
              touchX.current = null
            }}
          >
            <button ref={closeRef} type="button" className="icon-btn lightbox__close" onClick={close} aria-label="Close certificates">
              <CloseIcon />
            </button>

            <div className="lightbox__stage">
              {multi && (
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="Previous certificate">
                  <ArrowUpIcon style={{ transform: 'rotate(-90deg)' }} />
                </button>
              )}
              <img key={cert.id} src={cert.image} alt={`${cert.title}, ${group.title}, issued ${cert.date}`} />
              {multi && (
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="Next certificate">
                  <ArrowUpIcon style={{ transform: 'rotate(90deg)' }} />
                </button>
              )}
            </div>

            <figcaption className="lightbox__cap">
              <strong>{cert.title}</strong>
              <span>{group.title} · {cert.date}</span>
              {multi && <span className="lightbox__count" aria-live="polite">Certificate {viewer.i + 1} of {group.items.length}</span>}
            </figcaption>

            {multi && (
              <ul className="lightbox__thumbs" aria-label="Certificates in this group">
                {group.items.map((c, i) => (
                  <li key={c.id}>
                    <button type="button" className={`lthumb ${i === viewer.i ? 'is-active' : ''}`}
                      onClick={() => setViewer({ g: viewer.g, i })} aria-label={`Show ${c.title}`} aria-current={i === viewer.i}>
                      <img src={c.image} alt="" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </figure>
        </div>
      )}
    </section>
  )
}
