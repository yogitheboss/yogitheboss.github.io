import { m, useScroll, useSpring } from 'motion/react'
import { chapters, profile } from '@/data'
import { useActiveChapter } from '@/lib/useActiveChapter'

export function Nav() {
  const active = useActiveChapter()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <header className="nav">
      <m.div className="nav-progress" style={{ scaleX }} aria-hidden />
      <a href="#top" className="nav-logo" aria-label="Back to top">
        YR<span>.</span>
      </a>
      <nav aria-label="Chapters">
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined}>
                <span className="nav-num">0{i + 1}</span>
                <span className="nav-label">{c.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <a href={profile.resume} download="Yograj-Rajput-Resume.pdf" className="nav-resume">
        <span className="nav-resume-full">Résumé</span>
        <span className="nav-resume-short">CV</span> <span aria-hidden>↓</span>
      </a>
    </header>
  )
}
