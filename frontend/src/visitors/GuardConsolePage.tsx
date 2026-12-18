import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  Callout,
  EmptyState,
  FormField,
  PageHeader,
  Pagination,
  Skeleton,
  SurfaceCard,
} from '../components/ui'
import { formatDateTime } from '../lib/dates'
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
    <div className="bt-page-stack">
      <SurfaceCard>
        <PageHeader title={t('visitors.guardConsole')} />
        {notice && <Callout tone="notice">{notice}</Callout>}

        {canCheckIn && (
          <div className="bt-guard-forms-grid">
            <form
              className="editor bt-guard-panel"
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
                <Callout tone={codeBlocked ? 'warning' : 'danger'} role="alert">
                  {t(codeBlocked ? 'errors.writeUnconfirmed' : codeDetail.key, codeDetail)}
                </Callout>
              ) : null}

              <FormField
                id="guard-code"
                label={t('visitors.approvalCode')}
                error={
                  codeForm.formState.errors.approvalCode ? t('errors.required') : undefined
                }
              >
                {({ inputProps }) => (
                  <input
                    {...inputProps}
                    className="mono"
                    autoCapitalize="characters"
                    {...codeForm.register('approvalCode')}
                  />
                )}
              </FormField>

              <FormField id="guard-code-vehicle" label={t('visitors.vehicleOptional')}>
                {({ inputProps }) => (
                  <input {...inputProps} className="mono" {...codeForm.register('vehicleNo')} />
                )}
              </FormField>

              <FormField id="guard-code-reason" label={t('visitors.reasonOptional')}>
                {({ inputProps }) => <input {...inputProps} {...codeForm.register('visitReason')} />}
              </FormField>

              <div className="row">
                <button
                  className="bt-guard-action"
                  disabled={codeCheckIn.isPending || codeBlocked}
                >
                  {t(codeCheckIn.isPending ? 'saving' : 'visitors.checkInWithCode')}
                </button>
              </div>
            </form>

            <WalkInForm onCheckedIn={() => setNotice(t('visitors.checkedInAlert'))} />
          </div>
        )}
      </SurfaceCard>

      {canReadOnSite && (
        <SurfaceCard>
          <h2>{t('visitors.onSiteTitle')}</h2>
          {onSite.isLoading && <Skeleton lines={4} />}
          {onSite.isError && (
            <Callout tone="danger" role="alert">
              {t('errors.unavailable')}
            </Callout>
          )}
          {onSite.data && (onSite.data.content?.length ?? 0) === 0 && (
            <EmptyState title={t('visitors.emptyOnSite')} />
          )}
          {onSite.data && (onSite.data.content?.length ?? 0) > 0 && (
            <div className="table-wrap">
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
                      <td className="mono">{v.vehicleNo || '—'}</td>
                      <td>{formatDateTime(v.entryTime)}</td>
                      <td>
                        {canCheckOut && v.id ? (
                          <button
                            type="button"
                            className="secondary bt-guard-action"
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
            </div>
          )}
          <Pagination
            page={page}
            totalPages={onSite.data?.totalPages ?? 0}
            isFetching={onSite.isFetching}
            hideWhenSinglePage
            onPageChange={setPage}
          />
        </SurfaceCard>
      )}
    </div>
  )
}
