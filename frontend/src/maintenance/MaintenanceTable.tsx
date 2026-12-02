import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { MaintenancePriorityChip, MaintenanceStatusChip } from './MaintenanceBadges'

type Item = components['schemas']['MaintenanceResponse']

export function MaintenanceTable({
  items,
  totalPages,
  page,
  isFetching,
  onPageChange,
}: {
  items: Item[]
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
          <table aria-label={t('maintenance.queue')}>
            <thead>
              <tr>
                {(
                  [
                    'maintenance.unit',
                    'maintenance.description',
                    'maintenance.priority',
                    'people.status',
                    'actions',
                  ] as const
                ).map((k) => (
                  <th scope="col" key={k === 'maintenance.unit' ? 'complaints.unit' : k}>
                    {t(k === 'maintenance.unit' ? 'complaints.unit' : k)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>
                    {item.blockName} — {item.unitNo}
                  </td>
                  <td>{item.description}</td>
                  <td>
                    <MaintenancePriorityChip priority={item.priority} />
                  </td>
                  <td>
                    <MaintenanceStatusChip status={item.status} />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => item.id && navigate(`/maintenance/${item.id}`)}
                    >
                      {t('maintenance.viewDetails')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>{t('maintenance.empty')}</p>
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
