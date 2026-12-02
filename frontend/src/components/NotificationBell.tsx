import { useQuery } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
const api = browserSession.api

export function NotificationBell() {
  const { t } = useTranslation()
  const enabled = browserSession.can('NOTIFICATION_READ_OWN')

  const query = useQuery({
    queryKey: ['notifications', 'unread-count'],
    enabled,
    refetchInterval: 30_000,
    queryFn: async () => (await api.get<Schema['UnreadCountResponse']>('/api/notifications/unread-count')).data,
  })

  if (!enabled || query.isPending) return null

  const count = query.data?.count ?? 0

  return (
    <Link
      to="/notifications"
      className="secondary"
      aria-label={t('notifications.bellLabel', { count })}
    >
      <span>{t('notifications.bell')}</span>{' '}
      <span className="status" data-status={count > 0 ? 'WARNING' : 'VACANT'}>
        {count}
      </span>
    </Link>
  )
}
