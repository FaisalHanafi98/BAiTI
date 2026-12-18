import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  Callout,
  EmptyState,
  MoneyText,
  PageHeader,
  Pagination,
  Skeleton,
  SlideOverDrawer,
  SurfaceCard,
} from '../components/ui'
import { BillPaymentsPanel } from './Bills'
import { BillStatusChip } from './BillStatusChip'

type Schema = components['schemas']
const api = browserSession.api

export function MyBills() {
  const { t } = useTranslation()
  const [page, setPage] = useState(0)
  const [selectedBillId, setSelectedBillId] = useState<string>()
  const bills = useQuery({
    queryKey: ['finance', 'my-bills', page],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FinancePageBillResponse']>('/api/bills/my', {
          params: { page, size: 20 },
          signal,
        })
      ).data,
  })

  return (
    <SurfaceCard>
      <PageHeader title={t('finance.myBills')} />

      {bills.isPending && <Skeleton lines={4} />}
      {bills.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(bills.error, 'finance').key)}</span>
            <button type="button" className="secondary" onClick={() => void bills.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}

      {bills.data &&
        (bills.data.content?.length ? (
          <div className="table-wrap">
            <table className="bt-responsive-cards" aria-label={t('finance.myBills')}>
              <thead>
                <tr>
                  {(
                    [
                      'unitNo',
                      'finance.billingMonth',
                      'type',
                      'finance.amount',
                      'finance.outstanding',
                      'people.status',
                      'actions',
                    ] as const
                  ).map((k) => (
                    <th scope="col" key={k}>
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bills.data.content.map((bill) => (
                  <tr key={bill.id}>
                    <td data-label={t('unitNo')}>
                      {bill.blockName} — {bill.unitNo}
                    </td>
                    <td data-label={t('finance.billingMonth')} className="mono">
                      {bill.billingMonth?.slice(0, 7)}
                    </td>
                    <td data-label={t('type')}>{bill.billType}</td>
                    <td data-label={t('finance.amount')} className="money">
                      <MoneyText value={bill.amount} />
                    </td>
                    <td data-label={t('finance.outstanding')} className="money">
                      <MoneyText value={bill.outstandingBalance} />
                    </td>
                    <td data-label={t('people.status')}>
                      <BillStatusChip status={bill.status} />
                    </td>
                    <td data-label={t('actions')}>
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => setSelectedBillId(bill.id)}
                      >
                        {t('finance.viewPayments')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title={t('finance.billsEmpty')} />
        ))}

      <Pagination
        page={page}
        totalPages={bills.data?.totalPages ?? 0}
        isFetching={bills.isFetching}
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={!!selectedBillId}
        title={t('finance.payments')}
        onClose={() => setSelectedBillId(undefined)}
      >
        {selectedBillId && (
          <BillPaymentsPanel billId={selectedBillId} onClose={() => setSelectedBillId(undefined)} />
        )}
      </SlideOverDrawer>
    </SurfaceCard>
  )
}
