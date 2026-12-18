import type { ReactNode } from 'react'
import type { SemanticTone } from '../../theme/tokens'

export type CalloutTone = Exclude<SemanticTone, 'positive'> | 'notice'

type CalloutProps = {
  tone?: CalloutTone
  title?: string
  role?: 'status' | 'alert'
  children: ReactNode
  className?: string
}

/** Accessible feedback banner; defaults to role="alert" for danger and role="status" otherwise. */
export function Callout({ tone = 'notice', title, role, children, className }: CalloutProps) {
  const resolvedRole = role ?? (tone === 'danger' ? 'alert' : 'status')
  const baseClass = tone === 'danger' ? 'callout error' : 'callout'
  return (
    <div
      className={className ? `${baseClass} ${className}` : baseClass}
      data-tone={tone}
      role={resolvedRole}
    >
      {title && <div className="callout-title">{title}</div>}
      <div>{children}</div>
    </div>
  )
}
