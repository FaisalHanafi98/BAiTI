import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
const api = browserSession.api

export function NotificationsPage() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const [unreadOnly, setUnreadOnly] = useState(false)

  const listQuery = useQuery({
    queryKey: ['notifications', 'list', { unreadOnly }],
    queryFn: async () =>
      (
        await api.get<Schema['SystemPageNotificationResponse']>('/api/notifications', {
          params: { unreadOnly, page: 0, size: 50 },
        })
      ).data,
  })

  const refreshAll = async () => {
    await Promise.all([
      queries.invalidateQueries({ queryKey: ['notifications'] }),
      queries.invalidateQueries({ queryKey: ['dashboard'] }),
    ])
  }

  const markRead = useMutation({
    mutationFn: async (id: string) =>
      (await api.post<Schema['NotificationResponse']>(`/api/notifications/${id}/read`)).data,
    onSuccess: refreshAll,
  })

  const markAllRead = useMutation({
    mutationFn: async () =>
      (await api.post<Schema['MarkAllReadResponse']>('/api/notifications/read-all')).data,
    onSuccess: refreshAll,
  })

  const items = listQuery.data?.content ?? []
  const mutationError = markRead.error ?? markAllRead.error
  const listErr = listQuery.isError ? describeError(listQuery.error, 'notifications') : null
  const mutErr = mutationError ? describeError(mutationError, 'notifications') : null

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h1>{t('notifications.title')}</h1>
          <p className="muted">{t('notifications.subtitle')}</p>
        </div>
        <div className="actions">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={unreadOnly}
              onChange={(e) => setUnreadOnly(e.target.checked)}
            />
            <span>{t('notifications.unreadOnly')}</span>
          </label>
          <button
            type="button"
            className="secondary"
            disabled={markAllRead.isPending}
            onClick={() => markAllRead.mutate()}
          >
            {t('notifications.markAllRead')}
          </button>
        </div>
      </div>

      {listErr && <p role="alert">{t(listErr.key, listErr.seconds ? { seconds: listErr.seconds } : undefined)}</p>}
      {mutErr && (
        <p role="alert">
          {isWriteUnconfirmed(mutationError)
            ? t('errors.writeUnconfirmed')
            : t(mutErr.key, mutErr.seconds ? { seconds: mutErr.seconds } : undefined)}
        </p>
      )}
      {listQuery.isLoading && <p role="status">{t('loading')}</p>}

      {!listQuery.isLoading && items.length === 0 && (
        <p className="muted">{t('notifications.empty')}</p>
      )}

      {items.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('notifications.title')}</th>
                <th>{t('notifications.unreadCount')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((n) => (
                <tr key={n.id}>
                  <td>
                    <strong>{n.title}</strong>
                    {n.message && <div className="muted">{n.message}</div>}
                    {n.createdAt && <div className="muted">{n.createdAt.slice(0, 16).replace('T', ' ')}</div>}
                  </td>
                  <td>
                    <span className="status" data-status={n.read ? 'VACANT' : 'WARNING'}>
                      {t(n.read ? 'notifications.statusRead' : 'notifications.statusUnread')}
                    </span>
                  </td>
                  <td>
                    {!n.read && n.id && (
                      <button
                        type="button"
                        className="secondary"
                        disabled={markRead.isPending}
                        onClick={() => markRead.mutate(n.id!)}
                      >
                        {t('notifications.markRead')}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
