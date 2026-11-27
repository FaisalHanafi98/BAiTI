import { useTranslation } from 'react-i18next'

export function AudienceBadge({ audience }: { audience?: string }) {
  const { t } = useTranslation()
  const key =
    audience === 'OWNERS'
      ? 'communityHub.owners'
      : audience === 'TENANTS'
        ? 'communityHub.tenants'
        : 'communityHub.allResidents'
  const token = audience === 'OWNERS' ? 'OCCUPIED' : audience === 'TENANTS' ? 'WARNING' : 'VACANT'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}

export function EventPhaseChip({ phase }: { phase?: string }) {
  const { t } = useTranslation()
  const key =
    phase === 'PAST' ? 'communityHub.past' : phase === 'ONGOING' ? 'communityHub.ongoing' : 'communityHub.upcoming'
  const token = phase === 'PAST' ? 'VACANT' : phase === 'ONGOING' ? 'WARNING' : 'OCCUPIED'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}

export function formatIso(iso?: string) {
  if (!iso) return '—'
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString()
}

export function toDatetimeLocal(iso?: string) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}
