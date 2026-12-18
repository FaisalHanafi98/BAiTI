import type { ReactNode } from 'react'

type EmptyStateProps = {
  title: string
  description?: string
  action?: ReactNode
}

/** Explicit empty-state box differentiating empty datasets from errors or loading. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="bt-empty">
      <p className="bt-empty-title">{title}</p>
      {description && <p className="bt-empty-body">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  )
}
