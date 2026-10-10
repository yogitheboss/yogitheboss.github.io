import type { Variants } from 'motion/react'

export const ease = [0.2, 0.7, 0.2, 1] as const

// Fade + lift. `custom` is the stagger index.
export const rise: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: i * 0.12 } }),
}

// Spread onto any m.* element to reveal it once it scrolls into view.
export const reveal = {
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, margin: '0px 0px -15% 0px' },
  variants: rise,
} as const
