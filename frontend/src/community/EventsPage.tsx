import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { m } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { browserSession } from '../auth/browser'
import { SPRING_GENTLE, SPRING_SNAPPY } from '../components/motion/MotionProvider'
import {
  Callout,
  EmptyState,
  PageHeader,
  Pagination,
  Skeleton,
  SurfaceCard,
} from '../components/ui'
import { formatDateTime } from '../lib/dates'
import { EventPhaseChip } from './CommunityBadges'

type Schema = components['schemas']
const api = browserSession.api

export function EventsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const [scope, setScope] = useState<'UPCOMING' | 'PAST' | 'ALL'>('UPCOMING')
  const canManage = browserSession.can('EVENT_MANAGE')

  const list = useQuery({
    queryKey: ['community', 'events', page, scope],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['CommunityPageEventResponse']>('/api/events', {
          params: { page, size: 20, scope },
          signal,
        })
      ).data,
  })

  return (
    <m.div
      className="bt-page-stack"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          title={t('communityHub.events')}
          actions={
            canManage ? (
              <button type="button" onClick={() => navigate('/community/events/manage')}>
                {t('communityHub.manageEvents')}
              </button>
            ) : undefined
          }
        />

        <div className="row filters">
          <label>
            {t('communityHub.scope')}
            <select
              value={scope}
              onChange={(e) => {
                setScope(e.target.value as 'UPCOMING' | 'PAST' | 'ALL')
                setPage(0)
              }}
            >
              <option value="UPCOMING">{t('communityHub.upcoming')}</option>
              <option value="PAST">{t('communityHub.past')}</option>
              <option value="ALL">{t('communityHub.all')}</option>
            </select>
          </label>
        </div>

        {list.isLoading && <Skeleton lines={4} />}
        {list.isError && (
          <Callout tone="danger" role="alert">
            {t('errors.unavailable')}
          </Callout>
        )}
        {list.data && (list.data.content?.length ?? 0) === 0 && (
          <EmptyState title={t('communityHub.emptyEvents')} />
        )}
      </SurfaceCard>

      {(list.data?.content?.length ?? 0) > 0 && (
        <div className="bt-events-grid">
          {(list.data?.content ?? []).map((ev, idx) => (
            <m.article
              key={ev.id}
              className="card bt-event-card"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: idx * 0.04 }}
            >
              <div className="row between">
                <h2>{ev.title}</h2>
                <EventPhaseChip phase={ev.phase} />
              </div>
              {ev.description && <p className="bt-event-desc">{ev.description}</p>}
              <dl className="bt-event-meta">
                <div>
                  <dt>{t('communityHub.startDate')}</dt>
                  <dd>{formatDateTime(ev.startDate)}</dd>
                </div>
                <div>
                  <dt>{t('communityHub.endDate')}</dt>
                  <dd>{formatDateTime(ev.endDate)}</dd>
                </div>
                <div>
                  <dt>{t('communityHub.location')}</dt>
                  <dd>{ev.location || '—'}</dd>
                </div>
              </dl>
            </m.article>
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={list.data?.totalPages ?? 0}
        isFetching={list.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />
    </m.div>
  )
}
