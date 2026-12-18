import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { SPRING_GENTLE, SPRING_SNAPPY } from '../components/motion/MotionProvider'
import {
  Callout,
  ConfirmDialog,
  EmptyState,
  PageHeader,
  Pagination,
  Skeleton,
  SurfaceCard,
} from '../components/ui'
import { formatDateTime } from '../lib/dates'
import { AudienceBadge } from './CommunityBadges'

type Schema = components['schemas']
const api = browserSession.api

export function FeedPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [targetAudience, setTargetAudience] = useState('')
  const [notice, setNotice] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const [confirmTarget, setConfirmTarget] = useState<Schema['AnnouncementResponse'] | null>(null)
  const canManage = browserSession.can('ANNOUNCEMENT_MANAGE')

  const feed = useQuery({
    queryKey: ['community', 'announcements', page, targetAudience],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['CommunityPageAnnouncementResponse']>('/api/announcements', {
          params: {
            page,
            size: 20,
            targetAudience: canManage && targetAudience ? targetAudience : undefined,
          },
          signal,
        })
      ).data,
  })

  const remove = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/announcements/${id}`)
    },
    onSuccess: async () => {
      setConfirmTarget(null)
      await queries.invalidateQueries({ queryKey: ['community'] })
      setNotice(t('communityHub.deletedAnnouncement'))
    },
  })

  async function openAttachment(id: string) {
    setDownloadError('')
    try {
      const res = await api.get<Blob>(`/api/announcements/${id}/attachment`, { responseType: 'blob' })
      const url = URL.createObjectURL(res.data)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `announcement-${id}`
      anchor.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      setDownloadError(t(describeError(err, 'community').key))
    }
  }

  return (
    <m.div
      className="bt-page-stack"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          title={t('communityHub.feed')}
          actions={
            canManage ? (
              <button type="button" onClick={() => navigate('/community/compose')}>
                {t('communityHub.compose')}
              </button>
            ) : undefined
          }
        />

        {notice && <Callout tone="notice">{notice}</Callout>}
        {downloadError && (
          <Callout tone="danger" role="alert">
            {downloadError}
          </Callout>
        )}

        {canManage && (
          <div className="row filters">
            <label>
              {t('communityHub.targetAudience')}
              <select
                value={targetAudience}
                onChange={(e) => {
                  setTargetAudience(e.target.value)
                  setPage(0)
                }}
              >
                <option value="">{t('communityHub.all')}</option>
                <option value="ALL">{t('communityHub.allResidents')}</option>
                <option value="OWNERS">{t('communityHub.owners')}</option>
                <option value="TENANTS">{t('communityHub.tenants')}</option>
              </select>
            </label>
          </div>
        )}

        {feed.isLoading && <Skeleton lines={4} />}
        {feed.isError && (
          <Callout tone="danger" role="alert">
            {t('errors.unavailable')}
          </Callout>
        )}
        {feed.data && (feed.data.content?.length ?? 0) === 0 && (
          <EmptyState title={t('communityHub.emptyFeed')} />
        )}
      </SurfaceCard>

      {(feed.data?.content?.length ?? 0) > 0 && (
        <div className="bt-feed-list">
          {(feed.data?.content ?? []).map((item, idx) => (
            <m.article
              key={item.id}
              className="card bt-announcement-card"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: idx * 0.04 }}
            >
              <div className="row between">
                <h2>{item.title}</h2>
                <AudienceBadge audience={item.targetAudience} />
              </div>
              <p className="bt-announcement-body">{item.content}</p>
              <div className="row between bt-announcement-footer">
                <p className="trail-meta">
                  {t('communityHub.postedBy', { name: item.postedByName || 'Staff' })} ·{' '}
                  {formatDateTime(item.postedAt)}
                </p>
                <div className="row">
                  {item.hasAttachment && item.id && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => void openAttachment(item.id!)}
                    >
                      {t('communityHub.downloadAttachment')}
                    </button>
                  )}
                  {canManage && item.id && (
                    <button
                      type="button"
                      className="secondary"
                      disabled={remove.isPending}
                      onClick={() => {
                        remove.reset()
                        setConfirmTarget(item)
                      }}
                    >
                      {t('remove')}
                    </button>
                  )}
                </div>
              </div>
            </m.article>
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={feed.data?.totalPages ?? 0}
        isFetching={feed.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={confirmTarget !== null}
        title={t('communityHub.deleteAnnouncementConfirm', { title: confirmTarget?.title ?? '' })}
        tone="danger"
        confirmLabel={t('confirm')}
        pending={remove.isPending}
        error={
          remove.error ? (
            <Callout tone="danger" role="alert">
              {t(describeError(remove.error, 'community').key)}
            </Callout>
          ) : undefined
        }
        onCancel={() => setConfirmTarget(null)}
        onConfirm={() => {
          if (confirmTarget?.id && !remove.isPending) remove.mutate(confirmTarget.id)
        }}
      />
    </m.div>
  )
}
