import { m, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Chapter } from '@/components/Chapter'
import { projects } from '@/data'

// Pinned section: vertical scroll drives the card track sideways.
export function Work() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  // Track is wider than the screen; slide it by exactly the overflow.
  const x = useTransform(p, (v) => `calc(${v} * (100vw - 100%))`)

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
              <a className="card" href={pr.href} target="_blank" rel="noreferrer">
                {pr.video ? (
                  <video className="card-video" src={pr.video} autoPlay muted loop playsInline />
                ) : pr.image ? (
                  <img className="card-video" src={pr.image} alt={pr.title} loading="lazy" />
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
                <span className="card-title">{pr.title}</span>
                <span className="card-desc">{pr.description}</span>
                <span className="card-cta">View project →</span>
              </a>
            </li>
          ))}
        </m.ol>
        <div className="work-bar" aria-hidden>
          <m.i style={{ scaleX: p }} />
        </div>
      </div>
    </section>
  )
}
