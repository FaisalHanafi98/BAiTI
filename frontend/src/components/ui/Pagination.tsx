import { useTranslation } from 'react-i18next'
import { ChevronLeftIcon, ChevronRightIcon } from './Icons'

type PaginationProps = {
  page: number
  totalPages: number
  isFetching?: boolean
  hideWhenSinglePage?: boolean
  onPageChange: (nextPage: number) => void
}

/** Accessible server-page navigation using the canonical `page` translation key. */
export function Pagination({
  page,
  totalPages,
  isFetching = false,
  hideWhenSinglePage = false,
  onPageChange,
}: PaginationProps) {
  const { t } = useTranslation()
  const safeTotal = Math.max(1, totalPages)
  if (hideWhenSinglePage && safeTotal <= 1 && page === 0) return null

  return (
    <div className="bt-pager">
      <button
        type="button"
        className="secondary"
        disabled={page === 0 || isFetching}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon size={16} />
        <span>{t('previous')}</span>
      </button>
      <span className="tabular muted">
        {t('page', { current: page + 1, total: safeTotal })}
      </span>
      <button
        type="button"
        className="secondary"
        disabled={isFetching || page + 1 >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <span>{t('next')}</span>
        <ChevronRightIcon size={16} />
      </button>
    </div>
  )
}
