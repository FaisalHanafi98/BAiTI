import { useState, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession, useSession } from '../auth/browser'
import { SPRING_GENTLE, SPRING_SNAPPY } from '../components/motion/MotionProvider'
import {
  BellIcon,
  BuildingIcon,
  Callout,
  ClipboardIcon,
  EmptyState,
  MoneyText,
  PageHeader,
  Skeleton,
  SurfaceCard,
  WalletIcon,
  WrenchIcon,
} from '../components/ui'
import { formatDateTime } from '../lib/dates'

type Schema = components['schemas']
type DashboardPayload = Schema['DashboardResponse']

const api = browserSession.api

type KpiTileProps = {
  label: string
  value: ReactNode
  hint?: string
  to?: string
  icon?: ReactNode
  highlight?: boolean
  index?: number
}

function KpiTile({ label, value, hint, to, icon, highlight = false, index = 0 }: KpiTileProps) {
  const inner = (
    <>
      <div className="bt-kpi-head">
        <span className="stat-label">{label}</span>
        {icon && <span className="bt-kpi-icon">{icon}</span>}
      </div>
      <div className="stat-value">{value}</div>
      {hint && <div className="trail-meta">{hint}</div>}
    </>
  )

  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...SPRING_SNAPPY, delay: index * 0.04 }}
    >
      {to ? (
        <Link
          className={highlight ? 'stat-card bt-kpi-link bt-kpi-highlight' : 'stat-card bt-kpi-link'}
          to={to}
        >
          {inner}
        </Link>
      ) : (
        <article className={highlight ? 'stat-card bt-kpi-highlight' : 'stat-card'}>{inner}</article>
      )}
    </m.div>
  )
}

export function Dashboard() {
  const { t } = useTranslation()
  const session = useSession()
  const [status, setStatus] = useState<'checking' | 'sessionActive' | 'errors.unavailable'>()

  const dashboard = useQuery({
    queryKey: ['dashboard', session.kind === 'signed-in' ? session.user.userId : 'none'],
    enabled: session.kind === 'signed-in',
    queryFn: async ({ signal }) => (await api.get<DashboardPayload>('/api/dashboard', { signal })).data,
  })

  if (session.kind !== 'signed-in') return null
  const data = dashboard.data
  const can = (permission: string) => browserSession.can(permission)

  return (
    <m.div
      className="bt-page-stack"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          eyebrow={t('workspace')}
          title={t('welcome', { name: session.user.name })}
          actions={
            <button
              type="button"
              className="secondary"
              disabled={status === 'checking'}
              onClick={async () => {
                setStatus('checking')
                try {
                  await browserSession.api.get('/api/auth/me')
                  setStatus('sessionActive')
                } catch {
                  setStatus('errors.unavailable')
                }
              }}
            >
              {t('checkSession')}
            </button>
          }
        />

        <p className="bt-role-line">
          <span>{t('role')}</span> <strong>{session.user.role}</strong>
        </p>

        {status && (
          <Callout tone={status === 'errors.unavailable' ? 'danger' : 'notice'} role="status">
            {t(status)}
          </Callout>
        )}

        {dashboard.isPending && <Skeleton lines={4} />}

        {dashboard.isError && (
          <Callout tone="danger" role="alert">
            <p>{t(describeError(dashboard.error, 'complaints').key)}</p>
            <button type="button" className="secondary" onClick={() => void dashboard.refetch()}>
              {t('retry')}
            </button>
          </Callout>
        )}

        {data && (
          <>
            <div className="stats-grid" aria-label={t('dashboard')}>
              {data.staff && (
                <>
                  <KpiTile
                    index={0}
                    label={t('dashboardView.openComplaints')}
                    value={data.staff.openComplaints ?? 0}
                    icon={<ClipboardIcon size={17} />}
                    to={can('COMPLAINT_READ_ALL') || can('COMPLAINT_PROGRESS') ? '/complaints' : undefined}
                  />
                  <KpiTile
                    index={1}
                    label={t('dashboardView.pendingMaintenance')}
                    value={data.staff.pendingMaintenance ?? 0}
                    icon={<WrenchIcon size={17} />}
                    to={
                      can('MAINTENANCE_READ_ALL') || can('MAINTENANCE_PROGRESS')
                        ? '/maintenance'
                        : undefined
                    }
                  />
                  <KpiTile
                    index={2}
                    label={t('dashboardView.unpaidBills')}
                    value={data.staff.unpaidOrOverdueBills ?? 0}
                    icon={<WalletIcon size={17} />}
                    to={can('BILL_READ_ALL') || can('BILL_MANAGE') ? '/finance/bills' : undefined}
                  />
                  <KpiTile
                    index={3}
                    label={t('dashboardView.occupancy')}
                    value={`${data.staff.occupancyPercent ?? 0}%`}
                    hint={t('dashboardView.occupancyRatio', {
                      occupied: data.staff.occupiedUnits ?? 0,
                      total: data.staff.totalUnits ?? 0,
                    })}
                    icon={<BuildingIcon size={17} />}
                    to={can('BLOCK_MANAGE') || can('UNIT_READ_ALL') ? '/property' : undefined}
                  />
                </>
              )}

              {data.resident && (
                <>
                  <KpiTile
                    index={0}
                    label={t('dashboardView.outstandingBalance')}
                    value={<MoneyText value={data.resident.outstandingBalance} />}
                    icon={<WalletIcon size={17} />}
                    highlight={Number(data.resident.outstandingBalance ?? '0') > 0}
                    to={can('BILL_READ_OWN') || can('PAYMENT_READ_OWN') ? '/finance/my-bills' : undefined}
                  />
                  <KpiTile
                    index={1}
                    label={t('dashboardView.openBills')}
                    value={data.resident.openBills ?? 0}
                    icon={<WalletIcon size={17} />}
                    to={can('BILL_READ_OWN') || can('PAYMENT_READ_OWN') ? '/finance/my-bills' : undefined}
                  />
                  <KpiTile
                    index={2}
                    label={t('dashboardView.openComplaints')}
                    value={data.resident.openComplaints ?? 0}
                    icon={<ClipboardIcon size={17} />}
                    to={
                      can('COMPLAINT_READ_OWN') || can('COMPLAINT_CREATE_OWN')
                        ? '/complaints/my'
                        : undefined
                    }
                  />
                  <KpiTile
                    index={3}
                    label={t('dashboardView.activeMaintenance')}
                    value={data.resident.openMaintenance ?? 0}
                    icon={<WrenchIcon size={17} />}
                    to={
                      can('MAINTENANCE_READ_OWN') || can('MAINTENANCE_CREATE_OWN')
                        ? '/maintenance/my'
                        : undefined
                    }
                  />
                </>
              )}

              {data.guard && (
                <KpiTile
                  index={0}
                  label={t('dashboardView.occupiedUnits')}
                  value={data.guard.occupiedUnits ?? 0}
                  icon={<BuildingIcon size={17} />}
                  to={can('UNIT_READ_ALL') ? '/property' : undefined}
                />
              )}

              <KpiTile
                index={4}
                label={t('dashboardView.unreadNotifications')}
                value={data.unreadNotifications ?? 0}
                icon={<BellIcon size={17} />}
                to={can('NOTIFICATION_READ_OWN') ? '/notifications' : undefined}
              />
            </div>

            {data.guard?.note && <Callout tone="info">{data.guard.note}</Callout>}

            <section className="bt-activity-section">
              <h2>{t('dashboardView.recentActivity')}</h2>
              {data.recentActivity?.length ? (
                <ol className="trail">
                  {data.recentActivity.map((entry, idx) => (
                    <m.li
                      key={`${entry.occurredAt ?? idx}-${idx}`}
                      className="trail-item"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...SPRING_SNAPPY, delay: idx * 0.03 }}
                    >
                      <div className="row between">
                        <strong>{entry.title}</strong>
                        <span className="trail-meta">{formatDateTime(entry.occurredAt)}</span>
                      </div>
                      {entry.detail && <p>{entry.detail}</p>}
                    </m.li>
                  ))}
                </ol>
              ) : (
                <EmptyState title={t('dashboardView.emptyActivity')} />
              )}
            </section>
          </>
        )}
      </SurfaceCard>
    </m.div>
  )
}
