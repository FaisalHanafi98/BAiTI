import type { ReactNode } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'

export const EASE_OUT_QUART = [0.22, 1, 0.36, 1] as const
export const SPRING_SNAPPY = { type: 'spring', stiffness: 460, damping: 34, mass: 0.85 } as const
export const SPRING_GENTLE = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 } as const

/**
 * Provides LazyMotion (domAnimation) and OS reduced-motion parity at the app root.
 * Keep domAnimation-only (`m.*` components) so initial bundle growth stays minimal.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
