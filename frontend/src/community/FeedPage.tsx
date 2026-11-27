import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError } from '../api/errors'
import { browserSession } from '../auth/browser'
import { AudienceBadge, formatIso } from './CommunityBadges'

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
    <section className="card">
      <div className="row between">
        <h1>{t('communityHub.feed')}</h1>
        {canManage && (
          <button type="button" onClick={() => navigate('/community/compose')}>
            {t('communityHub.compose')}
          </button>
        )}
      </div>

      {notice && <p role="status">{notice}</p>}
      {downloadError && <p role="alert">{downloadError}</p>}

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

      {feed.isLoading && <p role="status">{t('loading')}</p>}
      {feed.isError && <p role="alert">{t('errors.unavailable')}</p>}
      {feed.data && (feed.data.content?.length ?? 0) === 0 && <p>{t('communityHub.emptyFeed')}</p>}

      {(feed.data?.content ?? []).map((item) => (
        <article key={item.id} className="card">
          <div className="row between">
            <h2>{item.title}</h2>
            <AudienceBadge audience={item.targetAudience} />
          </div>
          <p>{item.content}</p>
          <p>
            <small>
              {t('communityHub.postedBy', { name: item.postedByName || 'Staff' })} · {formatIso(item.postedAt)}
            </small>
          </p>
          <div className="row">
            {item.hasAttachment && item.id && (
              <button type="button" className="secondary" onClick={() => void openAttachment(item.id!)}>
                {t('communityHub.downloadAttachment')}
              </button>
            )}
            {canManage && item.id && (
              <button
                type="button"
                className="secondary"
                disabled={remove.isPending}
                onClick={() => remove.mutate(item.id!)}
              >
                {t('delete')}
              </button>
            )}
          </div>
        </article>
      ))}

      {feed.data && (feed.data.totalPages ?? 0) > 1 && (
        <div className="row pager">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t('previous')}
          </button>
          <span>{t('pageOf', { page: page + 1, total: feed.data.totalPages })}</span>
          <button
            type="button"
            className="secondary"
            disabled={page + 1 >= (feed.data.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t('next')}
          </button>
        </div>
      )}
    </section>
  )
}
