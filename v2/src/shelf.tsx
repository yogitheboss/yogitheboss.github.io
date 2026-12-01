import { domAnimation, LazyMotion, m, MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { shelf } from '@/data'
import { reveal } from '@/lib/motion'
import './styles/global.css'

const groups = [
  { status: 'now', title: 'On my desk' },
  { status: 'next', title: 'Up next' },
  { status: 'done', title: 'Finished' },
] as const

function Shelf() {
  return (
    <>
      <header className="nav">
        <a href="/" className="nav-logo" aria-label="Back to portfolio">
          YR<span>.</span>
        </a>
        <a href="/" className="shelf-back">
          ← Back to portfolio
        </a>
      </header>
      <main className="shelf wrap">
        <p className="eyebrow">Off the clock</p>
        <h1>
          What I'm <em>into</em>.
        </h1>
        <p className="shelf-intro">Books, films, articles and papers I'm on right now, what's queued, and what I've finished.</p>
        {groups.map((g) => {
          const items = shelf.filter((it) => it.status === g.status)
          return (
            items.length > 0 && (
              <m.section key={g.status} className="shelf-group" {...reveal}>
                <h2>{g.title}</h2>
                <ul>
                  {items.map((it) => (
                    <li key={it.title}>
                      <span className="shelf-kind">{it.kind}</span>
                      <p className="shelf-title">
                        {it.href ? (
                          <a href={it.href} target="_blank" rel="noreferrer">
                            {it.title} ↗
                          </a>
                        ) : (
                          it.title
                        )}
                      </p>
                      <span className="shelf-by">{it.by}</span>
                      {it.note && <p className="shelf-note">{it.note}</p>}
                      {it.image && <img className="shelf-img" src={it.image} alt="" loading="lazy" decoding="async" />}
                    </li>
                  ))}
                </ul>
              </m.section>
            )
          )
        })}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Shelf />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
)
