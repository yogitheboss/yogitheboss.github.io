import { m } from 'motion/react'
import { Chapter } from '@/components/Chapter'
import { skills } from '@/data'
import { reveal } from '@/lib/motion'

export function Toolbox() {
  return (
    <section id="toolbox" className="toolbox wrap" data-chapter>
      <Chapter n={4} title="Toolbox" />
      <m.h2 {...reveal}>What I reach for.</m.h2>
      <div className="skills">
        {skills.map((s, i) => (
          <m.div key={s.group} className="skill-group" {...reveal} custom={i}>
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </m.div>
        ))}
      </div>
    </section>
  )
}
