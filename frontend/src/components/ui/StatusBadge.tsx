import type { SemanticTone } from '../../theme/tokens'

type StatusBadgeProps = {
  label: string
  tone?: SemanticTone
  legacyStatus?: 'VACANT' | 'OCCUPIED' | 'WARNING' | 'DANGER'
  className?: string
}

/** Domain-agnostic semantic pill pairing color, border, and accessible text label. */
export function StatusBadge({ label, tone = 'neutral', legacyStatus, className }: StatusBadgeProps) {
  return (
    <span
      className={className ? `status ${className}` : 'status'}
      data-tone={tone}
      data-status={legacyStatus}
    >
      {label}
    </span>
  )
}
