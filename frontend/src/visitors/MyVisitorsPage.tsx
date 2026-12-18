import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { browserSession } from '../auth/browser'
import { formatIso } from '../community/CommunityBadges'

type Schema = components['schemas']
const api = browserSession.api

function PreRegStatusChip({ status }: { status?: string }) {
  const { t } = useTranslation()
  const key =
    status === 'USED'
      ? 'visitors.used'
      : status === 'EXPIRED'
        ? 'visitors.expired'
        : status === 'CANCELLED'
          ? 'visitors.cancelled'
          : 'visitors.pending'
  const token = status === 'USED' ? 'OCCUPIED' : status === 'EXPIRED' || status === 'CANCELLED' ? 'DANGER' : 'VACANT'
  return (
    <span className="status" data-status={token}>
      {t(key)}
    </span>
  )
}

function VisitStatusChip({ status }: { status?: string }) {
  const { t } = useTranslation()
  const checkedIn = status === 'CHECKED_IN'
  return (
    <span className="status" data-status={checkedIn ? 'OCCUPIED' : 'VACANT'}>
      {t(checkedIn ? 'visitors.checkedIn' : 'visitors.checkedOut')}
    </span>
  )
}

export function MyVisitorsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [prePage] = useState(0)
  const [visitPage] = useState(0)
  const canCreate = browserSession.can('VISITOR_PREREG_CREATE_OWN')

  const preRegs = useQuery({
    queryKey: ['visitors', 'my-prereg', prePage],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['VisitorPagePreRegistrationResponse']>('/api/visitor-pre-registrations/my', {
          params: { page: prePage, size: 20 },
          signal,
        })
      ).data,
  })

  const visits = useQuery({
    queryKey: ['visitors', 'my-visits', visitPage],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['VisitorPageVisitorResponse']>('/api/visitors/my', {
          params: { page: visitPage, size: 20 },
          signal,
        })
      ).data,
  })

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('visitors.myVisitors')}</h1>
        {canCreate && (
          <button type="button" onClick={() => navigate('/visitors/pre-register')}>
            {t('visitors.preRegister')}
          </button>
        )}
      </div>

      <h2>{t('visitors.preRegistrations')}</h2>
      {preRegs.isLoading && <p role="status">{t('loading')}</p>}
      {preRegs.data && (preRegs.data.content?.length ?? 0) === 0 && <p>{t('visitors.emptyPreRegs')}</p>}
      {preRegs.data && (preRegs.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('visitors.visitorName')}</th>
                <th>{t('visitors.visitDate')}</th>
                <th>{t('visitors.status')}</th>
              </tr>
            </thead>
            <tbody>
              {preRegs.data.content?.map((r) => (
                <tr key={r.id}>
                  <td>{r.visitorName}</td>
                  <td>{r.visitDate}</td>
                  <td>
                    <PreRegStatusChip status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2>{t('visitors.visitHistory')}</h2>
      {visits.isLoading && <p role="status">{t('loading')}</p>}
      {visits.data && (visits.data.content?.length ?? 0) === 0 && <p>{t('visitors.emptyVisits')}</p>}
      {visits.data && (visits.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('visitors.visitorName')}</th>
                <th>{t('visitors.vehicle')}</th>
                <th>{t('visitors.entryTime')}</th>
                <th>{t('visitors.exitTime')}</th>
                <th>{t('visitors.status')}</th>
              </tr>
            </thead>
            <tbody>
              {visits.data.content?.map((v) => (
                <tr key={v.id}>
                  <td>{v.name}</td>
                  <td>{v.vehicleNo || '—'}</td>
                  <td>{formatIso(v.entryTime)}</td>
                  <td>{formatIso(v.exitTime)}</td>
                  <td>
                    <VisitStatusChip status={v.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
