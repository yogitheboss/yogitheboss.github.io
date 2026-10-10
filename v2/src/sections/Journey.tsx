import { m, useScroll } from 'motion/react'
import { useRef } from 'react'
import { Chapter } from '@/components/Chapter'
import { experience } from '@/data'
import { reveal } from '@/lib/motion'

export function Journey() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <section id="journey" ref={ref} className="journey wrap" data-chapter>
      <aside className="journey-side">
        <Chapter n={2} title="Journey" />
        <h2>Where I've been shipping.</h2>
        <div className="journey-line" aria-hidden>
          <m.i style={{ scaleY: scrollYProgress }} />
        </div>
      </aside>
      <ol className="journey-list">
        {experience.map((job) => (
          <m.li key={job.company} className="job" {...reveal}>
            <p className="job-date">{job.date}</p>
            <h3>
              {job.role}{' '}
              <a href={job.href} target="_blank" rel="noreferrer">
                @ {job.company}
              </a>
            </h3>
            <ul>
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </m.li>
        ))}
      </ol>
    </section>
  )
}
