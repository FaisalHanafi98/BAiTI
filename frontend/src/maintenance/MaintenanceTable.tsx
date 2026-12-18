import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { EmptyState, Pagination } from '../components/ui'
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
          <table className="bt-responsive-cards" aria-label={t('maintenance.queue')}>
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
                  <td data-label={t('complaints.unit')}>
                    {item.blockName} — {item.unitNo}
                  </td>
                  <td data-label={t('maintenance.description')}>{item.description}</td>
                  <td data-label={t('maintenance.priority')}>
                    <MaintenancePriorityChip priority={item.priority} />
                  </td>
                  <td data-label={t('people.status')}>
                    <MaintenanceStatusChip status={item.status} />
                  </td>
                  <td data-label={t('actions')}>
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
        <EmptyState title={t('maintenance.empty')} />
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
