import { m } from 'motion/react'
import { Chapter } from '@/components/Chapter'
import { profile } from '@/data'
import { reveal } from '@/lib/motion'

export function Contact() {
  return (
    <section id="contact" className="contact wrap" data-chapter>
      <Chapter n={5} title="Contact" />
      <m.h2 {...reveal}>
        Let's build something <em>people enjoy</em>.
      </m.h2>
      <m.div className="contact-links" {...reveal} custom={1}>
        {profile.social.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            {s.label} ↗
          </a>
        ))}
        <a href="/shelf/">What I'm up to →</a>
        <a href={profile.resume} target="_blank" rel="noreferrer" className="primary">
          Résumé ↗
        </a>
      </m.div>
      {/* Year comes from build time in the pre-rendered HTML. */}
      <footer suppressHydrationWarning>
        © {new Date().getFullYear()} {profile.name}. Built with React and Motion.
      </footer>
    </section>
  )
}
