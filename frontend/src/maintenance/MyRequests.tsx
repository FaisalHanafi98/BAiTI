import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { Callout, PageHeader, Skeleton, SurfaceCard } from '../components/ui'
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
        await api.get<Schema['MaintenancePageMaintenanceResponse']>(
          '/api/maintenance-requests/my',
          { params: { page, size: 20 }, signal },
        )
      ).data,
  })

  return (
    <SurfaceCard>
      <PageHeader
        title={t('maintenance.myRequests')}
        actions={
          canCreate ? (
            <button type="button" onClick={() => navigate('/maintenance/new')}>
              {t('maintenance.submit')}
            </button>
          ) : undefined
        }
      />

      {requests.isPending && <Skeleton lines={4} />}
      {requests.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(requests.error, 'maintenance').key)}</span>
            <button type="button" className="secondary" onClick={() => void requests.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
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
    </SurfaceCard>
  )
}
