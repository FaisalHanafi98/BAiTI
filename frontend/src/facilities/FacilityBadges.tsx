import { useTranslation } from 'react-i18next'

export const STANDARD_TIME_SLOTS = [
  '08:00-10:00',
  '10:00-12:00',
  '12:00-14:00',
  '14:00-16:00',
  '16:00-18:00',
  '18:00-20:00',
  '20:00-22:00',
] as const

export function defaultBookingDate() {
  const next = new Date(Date.now() + 24 * 60 * 60 * 1000)
  const y = next.getFullYear()
  const m = String(next.getMonth() + 1).padStart(2, '0')
  const d = String(next.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function FacilityStatusChip({ status }: { status?: string }) {
  const { t } = useTranslation()
  const key =
    status === 'MAINTENANCE'
      ? 'facilities.maintenance'
      : status === 'CLOSED'
        ? 'facilities.closed'
        : 'facilities.available'
  const token = status === 'CLOSED' ? 'DANGER' : status === 'MAINTENANCE' ? 'WARNING' : 'OCCUPIED'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}

export function BookingStatusChip({ status }: { status?: string }) {
  const { t } = useTranslation()
  const key =
    status === 'APPROVED'
      ? 'facilities.approved'
      : status === 'REJECTED'
        ? 'facilities.rejected'
        : status === 'CANCELLED'
          ? 'facilities.cancelled'
          : 'facilities.pending'
  const token =
    status === 'APPROVED'
      ? 'OCCUPIED'
      : status === 'REJECTED'
        ? 'DANGER'
        : status === 'CANCELLED'
          ? 'WARNING'
          : 'VACANT'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}
