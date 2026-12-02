import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'

type Status = NonNullable<components['schemas']['BillResponse']['status']>

export function BillStatusChip({ status }: { status?: Status }) {
  const { t } = useTranslation()
  const key =
    status === 'PAID'
      ? 'finance.paid'
      : status === 'OVERDUE'
        ? 'finance.overdue'
        : status === 'CANCELLED'
          ? 'finance.cancelled'
          : 'finance.unpaid'
  const token = status === 'PAID' ? 'OCCUPIED' : status === 'UNPAID' ? 'VACANT' : undefined
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}
