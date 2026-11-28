import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
const api = browserSession.api

export function ArrearsPage() {
  const { t } = useTranslation()

  const query = useQuery({
    queryKey: ['finance', 'arrears'],
    queryFn: async () =>
      (
        await api.get<Schema['FinancePageArrearsEntryResponse']>('/api/bills/arrears', {
          params: { page: 0, size: 50 },
        })
      ).data,
  })

  const entries = query.data?.content ?? []
  const err = query.isError ? describeError(query.error, 'finance') : null

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h1>{t('arrearsView.title')}</h1>
          <p className="muted">{t('arrearsView.subtitle')}</p>
        </div>
      </div>

      {err && <p role="alert">{t(err.key, err.seconds ? { seconds: err.seconds } : undefined)}</p>}
      {query.isLoading && <p role="status">{t('loading')}</p>}

      {!query.isLoading && entries.length === 0 && (
        <p className="muted">{t('arrearsView.empty')}</p>
      )}

      {entries.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('arrearsView.unit')}</th>
                <th>{t('arrearsView.block')}</th>
                <th>{t('arrearsView.billingMonth')}</th>
                <th>{t('arrearsView.dueDate')}</th>
                <th>{t('arrearsView.billType')}</th>
                <th>{t('arrearsView.balance')}</th>
                <th>{t('arrearsView.daysOverdue')}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.billId}>
                  <td>{entry.unitNo}</td>
                  <td>{entry.blockName}</td>
                  <td>{entry.billingMonth}</td>
                  <td>{entry.dueDate}</td>
                  <td>{entry.billType}</td>
                  <td>{`${entry.currency ?? 'MYR'} ${Number(entry.balance ?? 0).toFixed(2)}`}</td>
                  <td>{`${entry.daysOverdue ?? 0} d`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
