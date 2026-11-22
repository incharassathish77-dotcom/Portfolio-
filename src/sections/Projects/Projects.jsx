import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../../data/projects'
import SectionHeader from '../../components/SectionHeader'
import Glyph from '../../components/Glyph'
import { CloseIcon, ArrowUpIcon } from '../../components/Icons'
import './projects.css'

// GitHub / Live Demo buttons. They are siblings of the card's "open" button (never inside it),
// so clicking them can never trigger the details view.
function ProjectLinks({ project, size = 'sm', showSoon = false }) {
  return (
    <div className={`plinks plinks--${size}`}>
      <a className="plink" href={project.github} target="_blank" rel="noopener noreferrer"
        aria-label={`${project.name} on GitHub (opens in a new tab)`}>
        GitHub <Glyph name="external" size={15} />
      </a>
      {project.live && (
        <a className="plink plink--live" href={project.live} target="_blank" rel="noopener noreferrer"
          aria-label={`${project.name} live demo (opens in a new tab)`}>
          Live Demo <Glyph name="external" size={15} />
        </a>
      )}
      {!project.live && project.comingSoon && showSoon && (
        <span className="plink plink--off">Live Demo: Coming Soon</span>
      )}
    </div>
  )
}

export default function Projects() {
  const [openIndex, setOpenIndex] = useState(null)
  const lastTrigger = useRef(null)
  const sheetRef = useRef(null)
  const total = projects.length
  const project = openIndex === null ? null : projects[openIndex]

  const close = useCallback(() => setOpenIndex(null), [])
  const step = useCallback((d) => setOpenIndex((i) => (i === null ? i : (i + d + total) % total)), [total])

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab' && sheetRef.current) {
        // keep keyboard focus inside the dialog
        const f = [...sheetRef.current.querySelectorAll('a[href], button:not([disabled])')]
        if (!f.length) return
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [openIndex === null, close]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (openIndex !== null) { sheetRef.current?.querySelector('.pmodal__close')?.focus(); sheetRef.current?.scrollTo(0, 0) }
    else lastTrigger.current?.focus?.()
  }, [openIndex])

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader id="projects-title" kicker="Projects" title="Things I am building"
          lead="Seven projects, from web apps to a graphics editor in C. Select a project to see its full details." />

        <div className="projects__grid">
          {projects.map((p, i) => (
            <article key={p.id} className="pcard">
              <h3 className="pcard__title">
                <button type="button" className="pcard__open" aria-haspopup="dialog"
                  aria-label={`${p.name}: view project details`}
                  onClick={(e) => { lastTrigger.current = e.currentTarget; setOpenIndex(i) }}>
                  {p.name}
                </button>
              </h3>
              <p className="pcard__desc">{p.tagline}</p>
              <ProjectLinks project={p} />
              <span className="pcard__arrow" aria-hidden="true"><ArrowUpIcon style={{ transform: 'rotate(45deg)' }} /></span>
            </article>
          ))}
        </div>
      </div>

      {project && (
        <div className="pmodal" role="dialog" aria-modal="true" aria-labelledby="pmodal-title">
          <div className="pmodal__backdrop" onClick={close} />
          <div className="pmodal__sheet" ref={sheetRef}>
            <div className="pmodal__bar">
              <p className="pmodal__count">Project {openIndex + 1} of {total}</p>
              <button type="button" className="icon-btn pmodal__close" onClick={close} aria-label="Close project details">
                <CloseIcon />
              </button>
            </div>

            <div key={project.id} className="pmodal__content">
              <div className="pmodal__head">
                <h3 id="pmodal-title" className="pmodal__title">{project.name}</h3>
                {project.status && <span className="pmodal__status">{project.status}</span>}
              </div>

              <ProjectLinks project={project} size="lg" showSoon />

              <div className="pmodal__block">
                {project.description.map((para) => <p key={para} className="pmodal__text">{para}</p>)}
                {project.flow && (
                  <ol className="pflow" aria-label="User journey">
                    {project.flow.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                )}
              </div>

              {project.techGroups.length > 0 && (
                <div className="pmodal__block">
                  <h4 className="pmodal__sub">Technologies used</h4>
                  <div className="ptech">
                    {project.techGroups.map((g) => (
                      <div key={g.title} className="ptech__group">
                        <p className="ptech__label">{g.title}</p>
                        {g.items.some((it) => it.note) ? (
                          <ul className="ptech__rows">
                            {g.items.map((it) => (
                              <li key={it.name}><strong>{it.name}</strong>{it.note && <span>{it.note}</span>}</li>
                            ))}
                          </ul>
                        ) : (
                          <ul className="ptech__chips">
                            {g.items.map((it) => <li key={it.name} className="tag">{it.name}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.features && (
                <div className="pmodal__block">
                  <h4 className="pmodal__sub">Features</h4>
                  <ul className="pfeatures">{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
                </div>
              )}

              {project.platform && (
                <div className="pmodal__block">
                  <h4 className="pmodal__sub">Platform</h4>
                  <p className="pmodal__text">{project.platform}</p>
                </div>
              )}

            </div>

            <div className="pmodal__nav">
              <button type="button" className="jbtn" onClick={() => step(-1)} aria-label="Previous project">
                <ArrowUpIcon style={{ transform: 'rotate(-90deg)' }} />
              </button>
              <span className="pmodal__navtext">{projects[(openIndex + total - 1) % total].name} · {projects[(openIndex + 1) % total].name}</span>
              <button type="button" className="jbtn" onClick={() => step(1)} aria-label="Next project">
                <ArrowUpIcon style={{ transform: 'rotate(90deg)' }} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
