import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { Callout, PageHeader, Skeleton, SurfaceCard } from '../components/ui'
import { ComplaintTable } from './ComplaintTable'

type Schema = components['schemas']
const api = browserSession.api

export function MyComplaints() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const canCreate = browserSession.can('COMPLAINT_CREATE_OWN')

  const complaints = useQuery({
    queryKey: ['complaints', 'my', page],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['ComplaintPageComplaintResponse']>('/api/complaints/my', {
          params: { page, size: 20 },
          signal,
        })
      ).data,
  })

  return (
    <SurfaceCard>
      <PageHeader
        title={t('complaints.myComplaints')}
        actions={
          canCreate ? (
            <button type="button" onClick={() => navigate('/complaints/new')}>
              {t('complaints.submit')}
            </button>
          ) : undefined
        }
      />

      {complaints.isPending && <Skeleton lines={4} />}
      {complaints.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(complaints.error, 'complaints').key)}</span>
            <button type="button" className="secondary" onClick={() => void complaints.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}
      {complaints.data && (
        <ComplaintTable
          items={complaints.data.content ?? []}
          totalPages={complaints.data.totalPages ?? 0}
          page={page}
          isFetching={complaints.isFetching}
          onPageChange={setPage}
        />
      )}
    </SurfaceCard>
  )
}
