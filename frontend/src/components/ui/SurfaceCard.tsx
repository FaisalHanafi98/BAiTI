import type { HTMLAttributes, ReactNode } from 'react'

type SurfaceCardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode
}

/** Elevated Warm-White Level-1 card container backed by semantic tokens. */
export function SurfaceCard({ children, className, ...props }: SurfaceCardProps) {
  return (
    <section className={className ? `card ${className}` : 'card'} {...props}>
      {children}
    </section>
  )
}
