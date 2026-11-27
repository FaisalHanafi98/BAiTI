import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { browserSession } from '../auth/browser'
import { EventPhaseChip, formatIso } from './CommunityBadges'

type Schema = components['schemas']
const api = browserSession.api

export function EventsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const [scope, setScope] = useState<'UPCOMING' | 'PAST' | 'ALL'>('UPCOMING')
  const canManage = browserSession.can('EVENT_MANAGE')

  const list = useQuery({
    queryKey: ['community', 'events', page, scope],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['CommunityPageEventResponse']>('/api/events', {
          params: { page, size: 20, scope },
          signal,
        })
      ).data,
  })

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('communityHub.events')}</h1>
        {canManage && (
          <button type="button" onClick={() => navigate('/community/events/manage')}>
            {t('communityHub.manageEvents')}
          </button>
        )}
      </div>

      <div className="row filters">
        <label>
          {t('communityHub.scope')}
          <select
            value={scope}
            onChange={(e) => {
              setScope(e.target.value as 'UPCOMING' | 'PAST' | 'ALL')
              setPage(0)
            }}
          >
            <option value="UPCOMING">{t('communityHub.upcoming')}</option>
            <option value="PAST">{t('communityHub.past')}</option>
            <option value="ALL">{t('communityHub.all')}</option>
          </select>
        </label>
      </div>

      {list.isLoading && <p role="status">{t('loading')}</p>}
      {list.isError && <p role="alert">{t('errors.unavailable')}</p>}
      {list.data && (list.data.content?.length ?? 0) === 0 && <p>{t('communityHub.emptyEvents')}</p>}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <table>
          <thead>
            <tr>
              <th>{t('communityHub.title')}</th>
              <th>{t('communityHub.startDate')}</th>
              <th>{t('communityHub.endDate')}</th>
              <th>{t('communityHub.location')}</th>
              <th>{t('facilities.status')}</th>
            </tr>
          </thead>
          <tbody>
            {list.data.content?.map((ev) => (
              <tr key={ev.id}>
                <td>{ev.title}</td>
                <td>{formatIso(ev.startDate)}</td>
                <td>{formatIso(ev.endDate)}</td>
                <td>{ev.location || '—'}</td>
                <td>
                  <EventPhaseChip phase={ev.phase} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {list.data && (list.data.totalPages ?? 0) > 1 && (
        <div className="row pager">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t('previous')}
          </button>
          <span>{t('pageOf', { page: page + 1, total: list.data.totalPages })}</span>
          <button
            type="button"
            className="secondary"
            disabled={page + 1 >= (list.data.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t('next')}
          </button>
        </div>
      )}
    </section>
  )
}
