import { useEffect, useRef, useState } from 'react'
import { milestones } from '../../data/journey'
import JourneyArt from './JourneyArt'
import { ArrowUpIcon } from '../../components/Icons'
import './journey.css'

export default function Journey() {
  const [index, setIndex] = useState(0)
  const trackRef = useRef(null)
  const m = milestones[index]
  const last = milestones.length - 1

  // Keep the active node centred inside the timeline strip (sideways only).
  // Never scrolls the page itself, and does nothing on first render.
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    const track = trackRef.current
    const node = track?.querySelector('.jnode.is-active')
    if (!track || !node) return
    const left = node.offsetLeft - track.clientWidth / 2 + node.offsetWidth / 2
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }, [index])

  const go = (i) => setIndex(Math.max(0, Math.min(last, i)))

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); focusNode(index + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); focusNode(index - 1) }
  }
  const focusNode = (i) => {
    const target = Math.max(0, Math.min(last, i))
    requestAnimationFrame(() => document.getElementById(`jtab-${milestones[target].id}`)?.focus({ preventScroll: true }))
  }

  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <div className="container">
        <header className="journey__head">
          <p className="journey__kicker">My journey</p>
          <h2 id="journey-title" className="journey__title">From school notebooks to building with AI</h2>
        </header>

        <div className="journey__track-wrap">
          <div className="journey__track" ref={trackRef} role="tablist" aria-label="Journey milestones" onKeyDown={onKeyDown}>
            <span className="journey__rail" aria-hidden="true" />
            <span
              className="journey__rail journey__rail--fill"
              aria-hidden="true"
              style={{ '--p': index / last }}
            />
            {milestones.map((s, i) => (
              <button
                key={s.id}
                id={`jtab-${s.id}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-controls="journey-panel"
                tabIndex={i === index ? 0 : -1}
                className={`jnode ${i === index ? 'is-active' : ''} ${i < index ? 'is-done' : ''}`}
                onClick={() => go(i)}
              >
                <span className="jnode__dot" aria-hidden="true" />
                <span className="jnode__period">{s.period}</span>
                <span className="jnode__label">{s.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="journey-panel" role="tabpanel" aria-labelledby={`jtab-${m.id}`} className="jpanel">
          <div key={m.id} className="jpanel__body">
            <div className={`jpanel__media ${m.boxes ? 'jpanel__media--boxes' : ''}`}>
              {m.boxes ? (
                <dl className="jboxes">
                  <div className="jbox"><dt>Stage</dt><dd>{m.stage}</dd></div>
                  <div className="jbox"><dt>Period</dt><dd>{m.period}</dd></div>
                  <div className="jbox jbox--wide"><dt>Institution</dt><dd>{m.place}</dd></div>
                </dl>
              ) : (
                <>
                  <div className="jpanel__art"><JourneyArt name={m.art} /></div>
                  <span className="jpanel__stage">{m.stage}</span>
                </>
              )}
            </div>

            <div className="jpanel__text">
              {!m.boxes && <p className="jpanel__place">{m.place}</p>}
              <h3 className="jpanel__title">{m.title}</h3>
              <p className="jpanel__story">{m.story}</p>
              <ul className="jpanel__tags" aria-label="Highlights">
                {m.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </div>
          </div>

          <div className="jpanel__nav">
            <button type="button" className="jbtn" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous chapter">
              <ArrowUpIcon style={{ transform: 'rotate(-90deg)' }} />
            </button>
            <p className="jpanel__count" aria-live="polite">Chapter {index + 1} of {milestones.length}</p>
            <button type="button" className="jbtn jbtn--next" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next chapter">
              <ArrowUpIcon style={{ transform: 'rotate(90deg)' }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
