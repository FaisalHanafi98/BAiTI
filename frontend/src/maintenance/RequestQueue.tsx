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

export function RequestQueue() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [blockId, setBlockId] = useState('')
  const canCreate =
    browserSession.can('MAINTENANCE_PROGRESS') || browserSession.can('MAINTENANCE_CREATE_OWN')
  const canBlocks = browserSession.can('BLOCK_MANAGE')

  const requests = useQuery({
    queryKey: ['maintenance', 'queue', page, status, priority, blockId],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['MaintenancePageMaintenanceResponse']>('/api/maintenance-requests', {
          params: {
            page,
            size: 20,
            status: status || undefined,
            priority: priority || undefined,
            blockId: blockId || undefined,
          },
          signal,
        })
      ).data,
  })
  const blocks = useQuery({
    queryKey: ['property', 'block-options'],
    enabled: canBlocks,
    queryFn: ({ signal }) => fetchAllBlocks(signal),
  })

  return (
    <SurfaceCard>
      <PageHeader
        title={t('maintenance.queue')}
        actions={
          canCreate ? (
            <button type="button" onClick={() => navigate('/maintenance/new')}>
              {t('maintenance.submit')}
            </button>
          ) : undefined
        }
      />

      <div className="row filters">
        <label>
          {t('maintenance.filterStatus')}
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('maintenance.allStatuses')}</option>
            <option value="PENDING">{t('maintenance.pending')}</option>
            <option value="APPROVED">{t('maintenance.approved')}</option>
            <option value="IN_PROGRESS">{t('maintenance.inProgress')}</option>
            <option value="COMPLETED">{t('maintenance.completed')}</option>
            <option value="REJECTED">{t('maintenance.rejected')}</option>
          </select>
        </label>
        <label>
          {t('maintenance.filterPriority')}
          <select
            value={priority}
            onChange={(e) => {
              setPriority(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('maintenance.allPriorities')}</option>
            <option value="URGENT">{t('maintenance.urgent')}</option>
            <option value="HIGH">{t('maintenance.high')}</option>
            <option value="MEDIUM">{t('maintenance.medium')}</option>
            <option value="LOW">{t('maintenance.low')}</option>
          </select>
        </label>
        {canBlocks && (
          <label>
            {t('maintenance.filterBlock')}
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

      {requests.isPending && <Skeleton lines={5} />}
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
