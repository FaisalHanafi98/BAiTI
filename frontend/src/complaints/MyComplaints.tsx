import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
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
      (await api.get<Schema['ComplaintPageComplaintResponse']>('/api/complaints/my', { params: { page, size: 20 }, signal })).data,
  })

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('complaints.myComplaints')}</h1>
        {canCreate && (
          <button type="button" onClick={() => navigate('/complaints/new')}>
            {t('complaints.submit')}
          </button>
        )}
      </div>
      {complaints.isPending && <p role="status">{t('loading')}</p>}
      {complaints.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(complaints.error, 'complaints').key)}</p>
          <button className="secondary" onClick={() => void complaints.refetch()}>
            {t('retry')}
          </button>
        </div>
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
    </section>
  )
}
