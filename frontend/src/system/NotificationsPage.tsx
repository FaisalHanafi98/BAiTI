import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  Callout,
  DataTable,
  EmptyState,
  PageHeader,
  StatusBadge,
  SurfaceCard,
  type DataColumn,
} from '../components/ui'
import { formatDateTime } from '../lib/dates'

type Schema = components['schemas']
type NotificationItem = Schema['NotificationResponse']

const api = browserSession.api

export function NotificationsPage() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const [unreadOnly, setUnreadOnly] = useState(false)

  const listQuery = useQuery({
    queryKey: ['notifications', 'list', { unreadOnly }],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['SystemPageNotificationResponse']>('/api/notifications', {
          params: { unreadOnly, page: 0, size: 50 },
          signal,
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
      (await api.post<NotificationItem>(`/api/notifications/${id}/read`)).data,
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
  const mutUnconfirmed = isWriteUnconfirmed(mutationError)

  const columns: DataColumn<NotificationItem>[] = [
    {
      key: 'title',
      header: t('notifications.title'),
      cell: (n) => (
        <div>
          <strong>{n.title}</strong>
          {n.message && <div className="muted">{n.message}</div>}
          {n.createdAt && <div className="trail-meta tabular">{formatDateTime(n.createdAt)}</div>}
        </div>
      ),
    },
    {
      key: 'status',
      header: t('notifications.unreadCount'),
      cell: (n) => (
        <StatusBadge
          tone={n.read ? 'neutral' : 'warning'}
          legacyStatus={n.read ? 'VACANT' : 'WARNING'}
          label={t(n.read ? 'notifications.statusRead' : 'notifications.statusUnread')}
        />
      ),
    },
    {
      key: 'actions',
      header: t('actions'),
      cell: (n) =>
        !n.read && n.id ? (
          <button
            type="button"
            className="secondary"
            disabled={markRead.isPending}
            onClick={() => markRead.mutate(n.id!)}
          >
            {t('notifications.markRead')}
          </button>
        ) : null,
    },
  ]

  return (
    <SurfaceCard>
      <PageHeader
        title={t('notifications.title')}
        subtitle={t('notifications.subtitle')}
        actions={
          <div className="row">
            <label className="row">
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
        }
      />

      {mutErr && (
        <Callout tone={mutUnconfirmed ? 'warning' : 'danger'} role="alert">
          <p>
            {mutUnconfirmed
              ? t('errors.writeUnconfirmed')
              : t(mutErr.key, mutErr.seconds ? { seconds: mutErr.seconds } : undefined)}
          </p>
        </Callout>
      )}

      <DataTable
        ariaLabel={t('notifications.title')}
        items={items}
        columns={columns}
        getKey={(n, idx) => n.id ?? String(idx)}
        isLoading={listQuery.isLoading}
        errorMessage={
          listErr ? t(listErr.key, listErr.seconds ? { seconds: listErr.seconds } : undefined) : undefined
        }
        onRetry={() => void listQuery.refetch()}
        empty={<EmptyState title={t('notifications.empty')} />}
      />
    </SurfaceCard>
  )
}
