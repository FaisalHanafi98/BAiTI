import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { MaintenanceTable } from './MaintenanceTable'

type Schema = components['schemas']
const api = browserSession.api

export function MyRequests() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const canCreate = browserSession.can('MAINTENANCE_CREATE_OWN')

  const requests = useQuery({
    queryKey: ['maintenance', 'my', page],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['MaintenancePageMaintenanceResponse']>('/api/maintenance-requests/my', {
          params: { page, size: 20 },
          signal,
        })
      ).data,
  })

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('maintenance.myRequests')}</h1>
        {canCreate && (
          <button type="button" onClick={() => navigate('/maintenance/new')}>
            {t('maintenance.submit')}
          </button>
        )}
      </div>
      {requests.isPending && <p role="status">{t('loading')}</p>}
      {requests.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(requests.error, 'maintenance').key)}</p>
          <button className="secondary" onClick={() => void requests.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {requests.data && (
        <MaintenanceTable
          items={requests.data.content ?? []}
          totalPages={requests.data.totalPages ?? 0}
          page={page}
          isFetching={requests.isFetching}
          onPageChange={setPage}
        />
      )}
    </section>
  )
}
