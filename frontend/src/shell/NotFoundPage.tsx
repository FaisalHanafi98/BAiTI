import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PageHeader, SurfaceCard } from '../components/ui'

/** Neutral 404 screen rendered for unrecognised signed-in routes without revealing resource state. */
export function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <SurfaceCard className="bt-not-found">
      <PageHeader title={t('notFoundTitle')} subtitle={t('notFoundHelp')} />
      <div>
        <Link className="bt-btn-link" to="/dashboard">
          {t('goDashboard')}
        </Link>
      </div>
    </SurfaceCard>
  )
}
