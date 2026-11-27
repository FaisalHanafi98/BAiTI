import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { formatIso } from '../community/CommunityBadges'
import { WalkInForm } from './WalkInForm'

type Schema = components['schemas']
const api = browserSession.api

const codeSchema = z.object({
  approvalCode: z.string().refine((v) => v.trim().length > 0, 'errors.required'),
  vehicleNo: z.string().optional(),
  visitReason: z.string().optional(),
})

export function GuardConsolePage() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [notice, setNotice] = useState('')
  const canCheckIn = browserSession.can('VISITOR_CHECKIN')
  const canCheckOut = browserSession.can('VISITOR_CHECKOUT')
  const canReadOnSite = browserSession.can('VISITOR_READ_ONSITE')

  const codeForm = useForm<z.infer<typeof codeSchema>>({
    resolver: zodResolver(codeSchema),
    defaultValues: { approvalCode: '', vehicleNo: '', visitReason: '' },
  })

  const onSite = useQuery({
    queryKey: ['visitors', 'on-site', page],
    enabled: canReadOnSite,
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['VisitorPageVisitorResponse']>('/api/visitors/on-site', {
          params: { page, size: 20 },
          signal,
        })
      ).data,
  })

  const codeCheckIn = useMutation({
    mutationFn: async (body: Schema['CheckInVisitorRequest']) =>
      (await api.post<Schema['VisitorResponse']>('/api/visitors/check-in', body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['visitors'] })
      codeForm.reset({ approvalCode: '', vehicleNo: '', visitReason: '' })
      setNotice(t('visitors.checkedInAlert'))
    },
  })

  const checkOut = useMutation({
    mutationFn: async (id: string) =>
      (await api.post<Schema['VisitorResponse']>(`/api/visitors/${id}/check-out`)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['visitors'] })
      setNotice(t('visitors.checkedOutAlert'))
    },
  })

  const codeBlocked = isWriteUnconfirmed(codeCheckIn.error)
  const codeDetail = describeError(codeCheckIn.error, 'visitors')

  return (
    <section className="card">
      <h1>{t('visitors.guardConsole')}</h1>
      {notice && <p role="status">{notice}</p>}

      {canCheckIn && (
        <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          <form
            className="editor"
            noValidate
            onSubmit={codeForm.handleSubmit((values) => {
              if (codeCheckIn.isPending || codeBlocked) return
              setNotice('')
              codeCheckIn.mutate({
                approvalCode: values.approvalCode.trim().toUpperCase(),
                vehicleNo: values.vehicleNo?.trim() || undefined,
                visitReason: values.visitReason?.trim() || undefined,
              })
            })}
          >
            <h2>{t('visitors.checkInWithCode')}</h2>
            {codeCheckIn.error ? (
              <div className="callout" data-tone={codeBlocked ? 'warning' : 'danger'}>
                <p role="alert">{t(codeBlocked ? 'errors.writeUnconfirmed' : codeDetail.key, codeDetail)}</p>
              </div>
            ) : null}

            <label>
              {t('visitors.approvalCode')}
              <input aria-invalid={!!codeForm.formState.errors.approvalCode} {...codeForm.register('approvalCode')} />
            </label>
            <label>
              {t('visitors.vehicleOptional')}
              <input {...codeForm.register('vehicleNo')} />
            </label>
            <label>
              {t('visitors.reasonOptional')}
              <input {...codeForm.register('visitReason')} />
            </label>
            <div className="row">
              <button disabled={codeCheckIn.isPending || codeBlocked}>
                {t(codeCheckIn.isPending ? 'saving' : 'visitors.checkInWithCode')}
              </button>
            </div>
          </form>

          <WalkInForm onCheckedIn={() => setNotice(t('visitors.checkedInAlert'))} />
        </div>
      )}

      {canReadOnSite && (
        <>
          <h2>{t('visitors.onSiteTitle')}</h2>
          {onSite.isLoading && <p role="status">{t('loading')}</p>}
          {onSite.isError && <p role="alert">{t('errors.unavailable')}</p>}
          {onSite.data && (onSite.data.content?.length ?? 0) === 0 && <p>{t('visitors.emptyOnSite')}</p>}
          {onSite.data && (onSite.data.content?.length ?? 0) > 0 && (
            <table>
              <thead>
                <tr>
                  <th>{t('visitors.visitorName')}</th>
                  <th>{t('visitors.host')}</th>
                  <th>{t('visitors.unit')}</th>
                  <th>{t('visitors.vehicle')}</th>
                  <th>{t('visitors.entryTime')}</th>
                  <th>{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {onSite.data.content?.map((v) => (
                  <tr key={v.id}>
                    <td>{v.name}</td>
                    <td>{v.hostName}</td>
                    <td>{v.unitNo}</td>
                    <td>{v.vehicleNo || '—'}</td>
                    <td>{formatIso(v.entryTime)}</td>
                    <td>
                      {canCheckOut && v.id ? (
                        <button
                          type="button"
                          className="secondary"
                          disabled={checkOut.isPending}
                          onClick={() => checkOut.mutate(v.id!)}
                        >
                          {t('visitors.checkOut')}
                        </button>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {onSite.data && (onSite.data.totalPages ?? 0) > 1 && (
            <div className="row pager">
              <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                {t('previous')}
              </button>
              <span>{t('pageOf', { page: page + 1, total: onSite.data.totalPages })}</span>
              <button
                type="button"
                className="secondary"
                disabled={page + 1 >= (onSite.data.totalPages ?? 1)}
                onClick={() => setPage((p) => p + 1)}
              >
                {t('next')}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}
