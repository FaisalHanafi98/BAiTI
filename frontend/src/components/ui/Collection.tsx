import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Callout } from './Callout'
import { Skeleton } from './Skeleton'

export type DataColumn<T> = {
  key: string
  header: string
  cell: (item: T) => ReactNode
  className?: string
}

type BaseCollectionProps<T> = {
  ariaLabel: string
  items: T[]
  getKey: (item: T, index: number) => string
  isLoading?: boolean
  errorMessage?: string
  onRetry?: () => void
  empty: ReactNode
}

type DataTableProps<T> = BaseCollectionProps<T> & {
  columns: DataColumn<T>[]
}

/** Accessible scrollable data table handling loading, error + retry, and empty states. */
export function DataTable<T>({
  ariaLabel,
  items,
  columns,
  getKey,
  isLoading = false,
  errorMessage,
  onRetry,
  empty,
}: DataTableProps<T>) {
  const { t } = useTranslation()

  if (isLoading) return <Skeleton lines={4} />
  if (errorMessage) {
    return (
      <Callout tone="danger">
        <p>{errorMessage}</p>
        {onRetry && (
          <button type="button" className="secondary" onClick={onRetry}>
            {t('retry')}
          </button>
        )}
      </Callout>
    )
  }
  if (items.length === 0) return <>{empty}</>

  return (
    <div className="table-wrap">
      <table aria-label={ariaLabel}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th scope="col" key={col.key} className={col.className}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={getKey(item, idx)}>
              {columns.map((col) => (
                <td key={col.key} className={col.className}>
                  {col.cell(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type CardListProps<T> = BaseCollectionProps<T> & {
  renderCard: (item: T) => ReactNode
}

/** Mobile-friendly card list sharing the same loading/error/empty contract as DataTable. */
export function CardList<T>({
  ariaLabel,
  items,
  getKey,
  renderCard,
  isLoading = false,
  errorMessage,
  onRetry,
  empty,
}: CardListProps<T>) {
  const { t } = useTranslation()

  if (isLoading) return <Skeleton lines={3} />
  if (errorMessage) {
    return (
      <Callout tone="danger">
        <p>{errorMessage}</p>
        {onRetry && (
          <button type="button" className="secondary" onClick={onRetry}>
            {t('retry')}
          </button>
        )}
      </Callout>
    )
  }
  if (items.length === 0) return <>{empty}</>

  return (
    <ul className="bt-card-list" aria-label={ariaLabel}>
      {items.map((item, idx) => (
        <li key={getKey(item, idx)} className="bt-card-list-item">
          {renderCard(item)}
        </li>
      ))}
    </ul>
  )
}
