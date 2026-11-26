import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession, useSession } from '../auth/browser'
import { formatMoney } from '../finance/money'

type Schema = components['schemas']
type DashboardPayload = Schema['DashboardResponse']

const api = browserSession.api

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

  return (
    <section className="card">
      <div className="row between">
        <div>
          <p className="eyebrow">{t('workspace')}</p>
          <h1>{t('welcome', { name: session.user.name })}</h1>
          <p>
            {t('role')} <strong>{session.user.role}</strong>
          </p>
        </div>
        <button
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
      </div>
      {status && (
        <p
          className={status === 'errors.unavailable' ? 'callout error' : 'callout'}
          data-tone={status === 'errors.unavailable' ? 'danger' : 'notice'}
          role="status"
        >
          {t(status)}
        </p>
      )}
      {dashboard.isPending && <p role="status">{t('loading')}</p>}
      {dashboard.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(dashboard.error, 'complaints').key)}</p>
          <button className="secondary" onClick={() => void dashboard.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {data && (
        <>
          <div className="stats-grid" aria-label={t('dashboard')}>
            {data.staff && (
              <>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.openComplaints')}</div>
                  <div className="stat-value">{data.staff.openComplaints ?? 0}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.pendingMaintenance')}</div>
                  <div className="stat-value">{data.staff.pendingMaintenance ?? 0}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.unpaidBills')}</div>
                  <div className="stat-value">{data.staff.unpaidOrOverdueBills ?? 0}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.occupancy')}</div>
                  <div className="stat-value">{`${data.staff.occupancyPercent ?? 0}%`}</div>
                  <div className="trail-meta">
                    {t('dashboardView.occupancyRatio', {
                      occupied: data.staff.occupiedUnits ?? 0,
                      total: data.staff.totalUnits ?? 0,
                    })}
                  </div>
                </article>
              </>
            )}
            {data.resident && (
              <>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.outstandingBalance')}</div>
                  <div className="stat-value">{formatMoney(data.resident.outstandingBalance)}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.openBills')}</div>
                  <div className="stat-value">{data.resident.openBills ?? 0}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.openComplaints')}</div>
                  <div className="stat-value">{data.resident.openComplaints ?? 0}</div>
                </article>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.activeMaintenance')}</div>
                  <div className="stat-value">{data.resident.openMaintenance ?? 0}</div>
                </article>
              </>
            )}
            {data.guard && (
              <>
                <article className="stat-card">
                  <div className="stat-label">{t('dashboardView.occupiedUnits')}</div>
                  <div className="stat-value">{data.guard.occupiedUnits ?? 0}</div>
                </article>
              </>
            )}
            <article className="stat-card">
              <div className="stat-label">{t('dashboardView.unreadNotifications')}</div>
              <div className="stat-value">{data.unreadNotifications ?? 0}</div>
            </article>
          </div>
          {data.guard?.note && <p className="callout">{data.guard.note}</p>}
          <h2>{t('dashboardView.recentActivity')}</h2>
          {data.recentActivity?.length ? (
            <ol className="trail">
              {data.recentActivity.map((entry, idx) => (
                <li key={`${entry.occurredAt ?? idx}-${idx}`} className="trail-item">
                  <div className="row between">
                    <strong>{entry.title}</strong>
                    <span className="trail-meta">
                      {entry.occurredAt ? new Date(entry.occurredAt).toLocaleString() : '—'}
                    </span>
                  </div>
                  {entry.detail && <p>{entry.detail}</p>}
                </li>
              ))}
            </ol>
          ) : (
            <p>{t('dashboardView.emptyActivity')}</p>
          )}
        </>
      )}
    </section>
  )
}
