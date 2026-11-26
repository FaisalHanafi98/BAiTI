import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { BillPaymentsPanel } from './Bills'
import { BillStatusChip } from './BillStatusChip'
import { formatMoney } from './money'

type Schema = components['schemas']
const api = browserSession.api

export function MyBills() {
  const { t } = useTranslation()
  const [page, setPage] = useState(0)
  const [selectedBillId, setSelectedBillId] = useState<string>()
  const bills = useQuery({
    queryKey: ['finance', 'my-bills', page],
    queryFn: async ({ signal }) =>
      (await api.get<Schema['FinancePageBillResponse']>('/api/bills/my', { params: { page, size: 20 }, signal })).data,
  })
  return (
    <section className="card">
      <h1>{t('finance.myBills')}</h1>
      {selectedBillId && <BillPaymentsPanel billId={selectedBillId} onClose={() => setSelectedBillId(undefined)} />}
      {bills.isPending && <p role="status">{t('loading')}</p>}
      {bills.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(bills.error, 'finance').key)}</p>
          <button className="secondary" onClick={() => void bills.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {bills.data &&
        (bills.data.content?.length ? (
          <div className="table-wrap">
            <table aria-label={t('finance.myBills')}>
              <thead>
                <tr>
                  {(['unitNo', 'finance.billingMonth', 'type', 'finance.amount', 'finance.outstanding', 'people.status', 'actions'] as const).map(
                    (k) => (
                      <th scope="col" key={k}>
                        {t(k)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {bills.data.content.map((bill) => (
                  <tr key={bill.id}>
                    <td>
                      {bill.blockName} — {bill.unitNo}
                    </td>
                    <td>{bill.billingMonth?.slice(0, 7)}</td>
                    <td>{bill.billType}</td>
                    <td className="money">{formatMoney(bill.amount)}</td>
                    <td className="money">{formatMoney(bill.outstandingBalance)}</td>
                    <td>
                      <BillStatusChip status={bill.status} />
                    </td>
                    <td>
                      <button className="secondary" onClick={() => setSelectedBillId(bill.id)}>
                        {t('finance.viewPayments')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t('finance.billsEmpty')}</p>
        ))}
      <div className="row">
        <button className="secondary" disabled={page === 0 || bills.isFetching} onClick={() => setPage(page - 1)}>
          {t('previous')}
        </button>
        <span>{t('page', { current: page + 1, total: Math.max(1, bills.data?.totalPages ?? 0) })}</span>
        <button
          className="secondary"
          disabled={bills.isFetching || page + 1 >= (bills.data?.totalPages ?? 0)}
          onClick={() => setPage(page + 1)}
        >
          {t('next')}
        </button>
      </div>
    </section>
  )
}
