import { m, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Chapter } from '@/components/Chapter'
import { profile } from '@/data'

function Word({ p, range, children }: { p: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(p, range, [0.14, 1])
  return <m.span style={{ opacity }}>{children} </m.span>
}

// Pinned paragraph; each word lights up in turn as you scroll through the section.
export function Story() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const words = profile.about.split(' ')
  const step = 0.8 / words.length // finish lighting at 80%, leave a beat to read
  const photoOpacity = useTransform(p, [0, 0.2], [0.3, 1])

  return (
    <section id="story" ref={ref} className="story" data-chapter>
      <div className="pin">
        <div className="wrap story-wrap">
          <div>
            <Chapter n={1} title="Story" />
            <p className="story-text">
              {words.map((w, i) => (
                <Word key={i} p={p} range={[i * step, (i + 1) * step]}>
                  {w}
                </Word>
              ))}
            </p>
          </div>
          <m.img
            className="story-photo"
            src="/images/me.jpg"
            alt={profile.name}
            width={568}
            height={572}
            loading="lazy"
            style={{ opacity: photoOpacity }}
          />
        </div>
      </div>
    </section>
  )
}
