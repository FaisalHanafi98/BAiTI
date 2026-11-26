import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { MaintenancePriorityChip, MaintenanceStatusChip } from './MaintenanceBadges'

type Schema = components['schemas']
type Maintenance = Schema['MaintenanceResponse']
type Status = NonNullable<Maintenance['status']>

const api = browserSession.api

export function RequestDetail() {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [message, setMessage] = useState('')
  const [validationError, setValidationError] = useState('')
  const [notice, setNotice] = useState('')
  const canProgress = browserSession.can('MAINTENANCE_PROGRESS')

  const request = useQuery({
    queryKey: ['maintenance', 'detail', id],
    enabled: !!id,
    queryFn: async ({ signal }) =>
      (await api.get<Maintenance>(`/api/maintenance-requests/${id}`, { signal })).data,
  })

  const transition = useMutation({
    mutationFn: async (body: Schema['TransitionMaintenanceRequest']) =>
      (await api.post<Maintenance>(`/api/maintenance-requests/${id}/transition`, body)).data,
    onSuccess: async () => {
      setMessage('')
      setValidationError('')
      setNotice('maintenance.updated')
      await queries.invalidateQueries({ queryKey: ['maintenance'] })
    },
  })

  const data = request.data
  const blocked = isWriteUnconfirmed(transition.error)
  const detail = describeError(transition.error, 'maintenance')
  const showActions =
    canProgress && (data?.status === 'PENDING' || data?.status === 'APPROVED' || data?.status === 'IN_PROGRESS')

  function trigger(target: Status) {
    if (transition.isPending || blocked) return
    const trimmed = message.trim()
    if (target === 'REJECTED' && !trimmed) {
      setValidationError('maintenance.rejectNoteRequired')
      return
    }
    setValidationError('')
    setNotice('')
    transition.mutate({ status: target, message: trimmed || undefined })
  }

  return (
    <section className="card">
      <div className="row between">
        <h1>
          {data ? `${data.blockName} — ${data.unitNo}` : t('maintenance.queue')}
        </h1>
        <button
          type="button"
          className="secondary"
          onClick={() => navigate(browserSession.can('MAINTENANCE_READ_ALL') ? '/maintenance' : '/maintenance/my')}
        >
          {t('maintenance.backToList')}
        </button>
      </div>
      {request.isPending && <p role="status">{t('loading')}</p>}
      {request.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(request.error, 'maintenance').key)}</p>
          <button className="secondary" onClick={() => void request.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {data && (
        <>
          <div className="row">
            <MaintenanceStatusChip status={data.status} />
            <MaintenancePriorityChip priority={data.priority} />
            <span>{data.requestedByName}</span>
          </div>
          <p>{data.description}</p>
          {notice && (
            <p role="status" className="callout" data-tone="notice">
              {t(notice)}
            </p>
          )}
          {showActions && (
            <section className="editor" aria-label={t('maintenance.takeAction')}>
              <h2>{t('maintenance.takeAction')}</h2>
              {transition.error ? (
                <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
                  <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
                  {blocked && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => void request.refetch()}
                    >
                      {t('refreshView')}
                    </button>
                  )}
                </div>
              ) : null}
              <label>
                {t('maintenance.note')}
                <textarea
                  value={message}
                  aria-invalid={!!validationError}
                  aria-describedby={validationError ? 'mnt-note-err' : undefined}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              {validationError && (
                <span className="error" id="mnt-note-err">
                  {t(validationError)}
                </span>
              )}
              <div className="row">
                {data.status === 'PENDING' && (
                  <>
                    <button
                      type="button"
                      disabled={transition.isPending || blocked}
                      onClick={() => trigger('APPROVED')}
                    >
                      {t('maintenance.approve')}
                    </button>
                    <button
                      type="button"
                      className="danger"
                      disabled={transition.isPending || blocked}
                      onClick={() => trigger('REJECTED')}
                    >
                      {t('maintenance.reject')}
                    </button>
                  </>
                )}
                {data.status === 'APPROVED' && (
                  <button
                    type="button"
                    disabled={transition.isPending || blocked}
                    onClick={() => trigger('IN_PROGRESS')}
                  >
                    {t('maintenance.startWork')}
                  </button>
                )}
                {data.status === 'IN_PROGRESS' && (
                  <button
                    type="button"
                    disabled={transition.isPending || blocked}
                    onClick={() => trigger('COMPLETED')}
                  >
                    {t('maintenance.complete')}
                  </button>
                )}
              </div>
            </section>
          )}
        </>
      )}
    </section>
  )
}
