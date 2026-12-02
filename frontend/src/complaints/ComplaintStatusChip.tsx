import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'

type Status = NonNullable<components['schemas']['ComplaintResponse']['status']>

export function ComplaintStatusChip({ status }: { status?: Status }) {
  const { t } = useTranslation()
  const key =
    status === 'IN_PROGRESS'
      ? 'complaints.inProgress'
      : status === 'RESOLVED'
        ? 'complaints.resolved'
        : status === 'CLOSED'
          ? 'complaints.closed'
          : status === 'REJECTED'
            ? 'complaints.rejected'
            : 'complaints.open'
  const token =
    status === 'RESOLVED' || status === 'CLOSED'
      ? 'OCCUPIED'
      : status === 'REJECTED'
        ? 'DANGER'
        : status === 'IN_PROGRESS'
          ? 'WARNING'
          : 'VACANT'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}
