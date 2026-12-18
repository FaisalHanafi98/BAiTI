import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  DataTable,
  EmptyState,
  MoneyText,
  PageHeader,
  Pagination,
  SurfaceCard,
  type DataColumn,
} from '../components/ui'

type Schema = components['schemas']
type ArrearsEntry = Schema['ArrearsEntryResponse']

const api = browserSession.api

export function ArrearsPage() {
  const { t } = useTranslation()
  const [page, setPage] = useState(0)

  const query = useQuery({
    queryKey: ['finance', 'arrears', page],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FinancePageArrearsEntryResponse']>('/api/bills/arrears', {
          params: { page, size: 50 },
          signal,
        })
      ).data,
  })

  const entries = query.data?.content ?? []
  const err = query.isError ? describeError(query.error, 'finance') : null
  const columns: DataColumn<ArrearsEntry>[] = [
    { key: 'unitNo', header: t('arrearsView.unit'), cell: (entry) => entry.unitNo },
    { key: 'blockName', header: t('arrearsView.block'), cell: (entry) => entry.blockName },
    { key: 'billingMonth', header: t('arrearsView.billingMonth'), cell: (entry) => entry.billingMonth },
    { key: 'dueDate', header: t('arrearsView.dueDate'), cell: (entry) => entry.dueDate },
    { key: 'billType', header: t('arrearsView.billType'), cell: (entry) => entry.billType },
    {
      key: 'balance',
      header: t('arrearsView.balance'),
      cell: (entry) => <MoneyText value={entry.balance} currency={entry.currency ?? 'MYR'} />,
    },
    {
      key: 'daysOverdue',
      header: t('arrearsView.daysOverdue'),
      className: 'tabular',
      cell: (entry) => `${entry.daysOverdue ?? 0} d`,
    },
  ]

  return (
    <SurfaceCard>
      <PageHeader title={t('arrearsView.title')} subtitle={t('arrearsView.subtitle')} />
      <DataTable
        ariaLabel={t('arrearsView.title')}
        items={entries}
        columns={columns}
        getKey={(entry, idx) => entry.billId ?? String(idx)}
        isLoading={query.isLoading}
        errorMessage={err ? t(err.key, err.seconds ? { seconds: err.seconds } : undefined) : undefined}
        onRetry={() => void query.refetch()}
        empty={<EmptyState title={t('arrearsView.empty')} />}
      />
      <Pagination
        page={page}
        totalPages={query.data?.totalPages ?? 0}
        isFetching={query.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />
    </SurfaceCard>
  )
}
