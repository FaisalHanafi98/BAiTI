import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'

type Status = NonNullable<components['schemas']['MaintenanceResponse']['status']>
type Priority = NonNullable<components['schemas']['MaintenanceResponse']['priority']>

export function MaintenanceStatusChip({ status }: { status?: Status }) {
  const { t } = useTranslation()
  const key =
    status === 'APPROVED'
      ? 'maintenance.approved'
      : status === 'IN_PROGRESS'
        ? 'maintenance.inProgress'
        : status === 'COMPLETED'
          ? 'maintenance.completed'
          : status === 'REJECTED'
            ? 'maintenance.rejected'
            : 'maintenance.pending'
  const token =
    status === 'COMPLETED' || status === 'APPROVED'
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

export function MaintenancePriorityChip({ priority }: { priority?: Priority }) {
  const { t } = useTranslation()
  const key =
    priority === 'URGENT'
      ? 'maintenance.urgent'
      : priority === 'HIGH'
        ? 'maintenance.high'
        : priority === 'LOW'
          ? 'maintenance.low'
          : 'maintenance.medium'
  const token =
    priority === 'URGENT' ? 'DANGER' : priority === 'HIGH' ? 'WARNING' : 'VACANT'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}
