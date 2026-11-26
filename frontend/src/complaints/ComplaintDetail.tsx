import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { ComplaintStatusChip } from './ComplaintStatusChip'

type Schema = components['schemas']
type Detail = Schema['ComplaintDetailResponse']
type Status = NonNullable<Detail['status']>

const api = browserSession.api

function formatTime(value?: string) {
  if (!value) return '—'
  return new Date(value).toLocaleString()
}

export function ComplaintDetail() {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [message, setMessage] = useState('')
  const [validationError, setValidationError] = useState('')
  const [notice, setNotice] = useState('')
  const canProgress = browserSession.can('COMPLAINT_PROGRESS')
  const canOwnAction = browserSession.can('COMPLAINT_CREATE_OWN') || browserSession.can('COMPLAINT_READ_OWN')

  const complaint = useQuery({
    queryKey: ['complaints', 'detail', id],
    enabled: !!id,
    queryFn: async ({ signal }) => (await api.get<Detail>(`/api/complaints/${id}`, { signal })).data,
  })

  const update = useMutation({
    mutationFn: async (body: Schema['AddComplaintUpdateRequest']) =>
      (await api.post<Detail>(`/api/complaints/${id}/updates`, body)).data,
    onSuccess: async () => {
      setMessage('')
      setValidationError('')
      setNotice('complaints.updated')
      await queries.invalidateQueries({ queryKey: ['complaints'] })
    },
  })

  const data = complaint.data
  const blocked = isWriteUnconfirmed(update.error)
  const detail = describeError(update.error, 'complaints')

  function triggerTransition(target: Status) {
    if (update.isPending || blocked) return
    const trimmed = message.trim()
    if ((target === 'RESOLVED' || target === 'REJECTED') && !trimmed) {
      setValidationError('complaints.noteRequired')
      return
    }
    setValidationError('')
    setNotice('')
    update.mutate({ status: target, message: trimmed || undefined })
  }

  return (
    <section className="card">
      <div className="row between">
        <h1>{data?.title ?? t('complaints.queue')}</h1>
        <button
          type="button"
          className="secondary"
          onClick={() => navigate(browserSession.can('COMPLAINT_READ_ALL') ? '/complaints' : '/complaints/my')}
        >
          {t('complaints.backToList')}
        </button>
      </div>
      {complaint.isPending && <p role="status">{t('loading')}</p>}
      {complaint.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(complaint.error, 'complaints').key)}</p>
          <button className="secondary" onClick={() => void complaint.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {data && (
        <>
          <div className="row">
            <ComplaintStatusChip status={data.status} />
            <span>{data.categoryName}</span>
            <span>
              {data.blockName} — {data.unitNo}
            </span>
            <span>{data.residentName}</span>
          </div>
          <p>{data.description}</p>
          {notice && (
            <p role="status" className="callout" data-tone="notice">
              {t(notice)}
            </p>
          )}
          {(data.status === 'OPEN' && canProgress) ||
          (data.status === 'IN_PROGRESS' && canProgress) ||
          (data.status === 'RESOLVED' && (canProgress || canOwnAction)) ? (
            <section className="editor" aria-label={t('complaints.takeAction')}>
              <h2>{t('complaints.takeAction')}</h2>
              {update.error ? (
                <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
                  <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
                  {blocked && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => void complaint.refetch()}
                    >
                      {t('refreshView')}
                    </button>
                  )}
                </div>
              ) : null}
              <label>
                {t('complaints.note')}
                <textarea
                  value={message}
                  aria-invalid={!!validationError}
                  aria-describedby={validationError ? 'cmp-note-err' : undefined}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              {validationError && (
                <span className="error" id="cmp-note-err">
                  {t(validationError)}
                </span>
              )}
              <div className="row">
                {data.status === 'OPEN' && canProgress && (
                  <>
                    <button
                      type="button"
                      disabled={update.isPending || blocked}
                      onClick={() => triggerTransition('IN_PROGRESS')}
                    >
                      {t('complaints.startWork')}
                    </button>
                    <button
                      type="button"
                      className="danger"
                      disabled={update.isPending || blocked}
                      onClick={() => triggerTransition('REJECTED')}
                    >
                      {t('complaints.reject')}
                    </button>
                  </>
                )}
                {data.status === 'IN_PROGRESS' && canProgress && (
                  <button
                    type="button"
                    disabled={update.isPending || blocked}
                    onClick={() => triggerTransition('RESOLVED')}
                  >
                    {t('complaints.resolve')}
                  </button>
                )}
                {data.status === 'RESOLVED' && (canProgress || canOwnAction) && (
                  <>
                    <button
                      type="button"
                      disabled={update.isPending || blocked}
                      onClick={() => triggerTransition('CLOSED')}
                    >
                      {t('complaints.confirmClose')}
                    </button>
                    {canOwnAction && !canProgress && (
                      <button
                        type="button"
                        className="secondary"
                        disabled={update.isPending || blocked}
                        onClick={() => triggerTransition('IN_PROGRESS')}
                      >
                        {t('complaints.reopen')}
                      </button>
                    )}
                  </>
                )}
              </div>
            </section>
          ) : null}
          <h2>{t('complaints.trail')}</h2>
          <ol className="trail">
            {(data.updates ?? []).map((entry) => (
              <li key={entry.id} className="trail-item">
                <div className="row between">
                  <ComplaintStatusChip status={entry.status} />
                  <span className="trail-meta">
                    {entry.updatedByName} — {formatTime(entry.createdAt)}
                  </span>
                </div>
                <p>{entry.message}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  )
}
