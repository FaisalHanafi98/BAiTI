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
type Category = Schema['ComplaintCategoryResponse']
type Block = Schema['BlockResponse']

const api = browserSession.api

async function fetchAllBlocks(signal: AbortSignal) {
  const out: Block[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PropertyPageBlockResponse']>('/api/blocks', {
      params: { page, size: 100 },
      signal,
    })
    out.push(...(data.content ?? []))
    total = data.totalPages ?? 0
    page++
  }
  return out
}

export function ComplaintQueue() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [blockId, setBlockId] = useState('')
  const canCreate =
    browserSession.can('COMPLAINT_PROGRESS') || browserSession.can('COMPLAINT_CREATE_OWN')
  const canBlocks = browserSession.can('BLOCK_MANAGE')

  const complaints = useQuery({
    queryKey: ['complaints', 'queue', page, status, categoryId, blockId],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['ComplaintPageComplaintResponse']>('/api/complaints', {
          params: {
            page,
            size: 20,
            status: status || undefined,
            categoryId: categoryId || undefined,
            blockId: blockId || undefined,
          },
          signal,
        })
      ).data,
  })
  const categories = useQuery({
    queryKey: ['complaints', 'categories'],
    queryFn: async ({ signal }) =>
      (await api.get<Category[]>('/api/complaint-categories', { signal })).data,
  })
  const blocks = useQuery({
    queryKey: ['property', 'block-options'],
    enabled: canBlocks,
    queryFn: ({ signal }) => fetchAllBlocks(signal),
  })

  return (
    <SurfaceCard>
      <PageHeader
        title={t('complaints.queue')}
        actions={
          canCreate ? (
            <button type="button" onClick={() => navigate('/complaints/new')}>
              {t('complaints.submit')}
            </button>
          ) : undefined
        }
      />

      <div className="row filters">
        <label>
          {t('complaints.filterStatus')}
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('complaints.allStatuses')}</option>
            <option value="OPEN">{t('complaints.open')}</option>
            <option value="IN_PROGRESS">{t('complaints.inProgress')}</option>
            <option value="RESOLVED">{t('complaints.resolved')}</option>
            <option value="CLOSED">{t('complaints.closed')}</option>
            <option value="REJECTED">{t('complaints.rejected')}</option>
          </select>
        </label>
        <label>
          {t('complaints.filterCategory')}
          <select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('complaints.allCategories')}</option>
            {(categories.data ?? []).map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
        {canBlocks && (
          <label>
            {t('complaints.filterBlock')}
            <select
              value={blockId}
              onChange={(e) => {
                setBlockId(e.target.value)
                setPage(0)
              }}
            >
              <option value="">{t('allBlocks')}</option>
              {(blocks.data ?? []).map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {complaints.isPending && <Skeleton lines={5} />}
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
