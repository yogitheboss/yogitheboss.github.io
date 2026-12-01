import { m, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { Chapter } from '@/components/Chapter'
import { projects, type Shot } from '@/data'

// Pinned section: vertical scroll drives the card track sideways.
export function Work() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Track is wider than the screen; slide it by exactly the overflow.
  const x = useTransform(p, (v) => `calc(${v} * (100vw - 100%))`)

  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState<Shot | null>(null)
  const open = (s: Shot) => {
    setZoom(s)
    dialog.current?.showModal()
  }

  return (
    <section id="work" ref={ref} className="work" data-chapter>
      <div className="pin">
        <div className="wrap work-head">
          <Chapter n={3} title="Work" />
          <h2>Things I've built.</h2>
        </div>
        <m.ol className="work-track" style={{ x }}>
          {projects.map((pr, i) => (
            <li key={pr.title}>
              <article className="card">
                {pr.video ? (
                  <video className="card-video" src={pr.video} autoPlay muted loop playsInline />
                ) : pr.shots ? (
                  <div className="card-shots">
                    {pr.shots.map((s) => (
                      <button key={s.src} type="button" className="card-shot" onClick={() => open(s)} aria-label={`Enlarge: ${s.alt}`}>
                        <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                ) : pr.youtube ? (
                  <iframe
                    className="card-video"
                    src={`https://www.youtube-nocookie.com/embed/${pr.youtube}?autoplay=1&mute=1&loop=1&playlist=${pr.youtube}&controls=0&playsinline=1`}
                    title={pr.title}
                    loading="lazy"
                    allow="autoplay; encrypted-media"
                    tabIndex={-1}
                  />
                ) : (
                  <span className="card-num">0{i + 1}</span>
                )}
                <span className="card-tag">{pr.tag}</span>
                <a className="card-title" href={pr.href} target="_blank" rel="noreferrer">
                  {pr.title}
                </a>
                <span className="card-desc">{pr.description}</span>
                <span className="card-cta">View project →</span>
              </article>
            </li>
          ))}
        </m.ol>
        <div className="work-bar" aria-hidden>
          <m.i style={{ scaleX: p }} />
        </div>
      </div>

      {/* Native modal: Esc closes, focus is trapped. Click anywhere to close. */}
      <dialog ref={dialog} className="zoom" onClick={() => dialog.current?.close()} onClose={() => setZoom(null)}>
        {zoom && (
          // Thumb is already cached, so it shows instantly as the background while the full image loads.
          <img src={zoom.full ?? zoom.src} alt={zoom.alt} style={{ backgroundImage: `url(${zoom.src})` }} />
        )}
      </dialog>
    </section>
  )
}
