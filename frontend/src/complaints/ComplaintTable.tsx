import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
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
          <table aria-label={t('complaints.queue')}>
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
                  <td>{item.title}</td>
                  <td>{item.categoryName}</td>
                  <td>
                    {item.blockName} — {item.unitNo}
                  </td>
                  <td>
                    <ComplaintStatusChip status={item.status} />
                  </td>
                  <td>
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
        <p>{t('complaints.empty')}</p>
      )}
      <div className="row">
        <button
          className="secondary"
          disabled={page === 0 || isFetching}
          onClick={() => onPageChange(page - 1)}
        >
          {t('previous')}
        </button>
        <span>{t('page', { current: page + 1, total: Math.max(1, totalPages) })}</span>
        <button
          className="secondary"
          disabled={isFetching || page + 1 >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          {t('next')}
        </button>
      </div>
    </>
  )
}
