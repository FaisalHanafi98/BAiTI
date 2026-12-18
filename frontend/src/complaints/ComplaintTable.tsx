import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { EmptyState, Pagination } from '../components/ui'
import { ComplaintStatusChip } from './ComplaintStatusChip'

type Complaint = components['schemas']['ComplaintResponse']

export function ComplaintTable({
  items,
  totalPages,
  page,
  isFetching,
  onPageChange,
}: {
  items: Complaint[]
  totalPages: number
  page: number
  isFetching: boolean
  onPageChange: (next: number) => void
}) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <>
      {items.length ? (
        <div className="table-wrap">
          <table className="bt-responsive-cards" aria-label={t('complaints.queue')}>
            <thead>
              <tr>
                {(
                  [
                    'complaints.title',
                    'complaints.category',
                    'complaints.unit',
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
              {items.map((item) => (
                <tr key={item.id}>
                  <td data-label={t('complaints.title')}>{item.title}</td>
                  <td data-label={t('complaints.category')}>{item.categoryName}</td>
                  <td data-label={t('complaints.unit')}>
                    {item.blockName} — {item.unitNo}
                  </td>
                  <td data-label={t('people.status')}>
                    <ComplaintStatusChip status={item.status} />
                  </td>
                  <td data-label={t('actions')}>
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => item.id && navigate(`/complaints/${item.id}`)}
                    >
                      {t('complaints.viewTrail')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title={t('complaints.empty')} />
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        isFetching={isFetching}
        onPageChange={onPageChange}
      />
    </>
  )
}
