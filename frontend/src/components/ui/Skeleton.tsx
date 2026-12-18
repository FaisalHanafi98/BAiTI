import { useTranslation } from 'react-i18next'

type SkeletonProps = {
  lines?: number
}

/** Layout-preserving loading placeholder announcing busy status without false progress claims. */
export function Skeleton({ lines = 3 }: SkeletonProps) {
  const { t } = useTranslation()
  return (
    <div className="bt-skeleton-stack" role="status" aria-label={t('loading')}>
      <span className="sr-only">{t('loading')}</span>
      {Array.from({ length: lines }, (_, index) => (
        <div
          key={index}
          className="bt-skeleton"
          style={{ width: index === lines - 1 ? '62%' : '100%' }}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
