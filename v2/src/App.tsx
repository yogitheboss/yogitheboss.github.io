import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Nav } from '@/components/Nav'
import { Contact } from '@/sections/Contact'
import { Hero } from '@/sections/Hero'
import { Journey } from '@/sections/Journey'
import { Story } from '@/sections/Story'
import { Toolbox } from '@/sections/Toolbox'
import { Work } from '@/sections/Work'

export default function App() {
  return (
    // strict: only the lightweight `m` components are allowed, keeping the bundle small.
    // reducedMotion="user": honours the OS "reduce motion" setting.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#story" className="skip">
          Skip to content
        </a>
        <Nav />
        <main>
          <Hero />
          <Story />
          <Journey />
          <Work />
          <Toolbox />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  )
}
