import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  Callout,
  EmptyState,
  PageHeader,
  Pagination,
  Skeleton,
  SurfaceCard,
} from '../components/ui'
import { BookingStatusChip } from './FacilityBadges'

type Schema = components['schemas']
const api = browserSession.api

export function MyBookingsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState('')
  const [notice, setNotice] = useState('')
  const canBook = browserSession.can('BOOKING_CREATE_OWN')
  const canCancel = browserSession.can('BOOKING_CANCEL_OWN')

  const list = useQuery({
    queryKey: ['facilities', 'my-bookings', page, status],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilityPageBookingResponse']>('/api/facility-bookings/my', {
          params: { page, size: 20, status: status || undefined },
          signal,
        })
      ).data,
  })

  const cancel = useMutation({
    mutationFn: async (id: string) =>
      (await api.post<Schema['BookingResponse']>(`/api/facility-bookings/${id}/cancel`)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      setNotice(t('facilities.bookingCancelled'))
    },
  })

  const blocked = isWriteUnconfirmed(cancel.error)
  const detail = describeError(cancel.error, 'facilities')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('facilities.myBookings')}
        actions={
          canBook ? (
            <button type="button" onClick={() => navigate('/facilities/book')}>
              {t('facilities.bookFacility')}
            </button>
          ) : undefined
        }
      />

      {notice && <Callout tone="notice">{notice}</Callout>}
      {cancel.error ? (
        <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
          {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
        </Callout>
      ) : null}

      <div className="row filters">
        <label>
          {t('facilities.filterStatus')}
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('facilities.allStatuses')}</option>
            <option value="PENDING">{t('facilities.pending')}</option>
            <option value="APPROVED">{t('facilities.approved')}</option>
            <option value="REJECTED">{t('facilities.rejected')}</option>
            <option value="CANCELLED">{t('facilities.cancelled')}</option>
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
        <EmptyState title={t('facilities.emptyBookings')} />
      )}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
          <table className="bt-responsive-cards" aria-label={t('facilities.myBookings')}>
            <thead>
              <tr>
                <th>{t('facilities.facility')}</th>
                <th>{t('facilities.bookingDate')}</th>
                <th>{t('facilities.timeSlot')}</th>
                <th>{t('facilities.status')}</th>
                <th>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {list.data.content?.map((b) => (
                <tr key={b.id}>
                  <td data-label={t('facilities.facility')}>{b.facilityName}</td>
                  <td data-label={t('facilities.bookingDate')} className="mono">
                    {b.bookingDate}
                  </td>
                  <td data-label={t('facilities.timeSlot')} className="mono">
                    {b.timeSlot}
                  </td>
                  <td data-label={t('facilities.status')}>
                    <BookingStatusChip status={b.status} />
                  </td>
                  <td data-label={t('actions')}>
                    {canCancel && (b.status === 'PENDING' || b.status === 'APPROVED') && b.id ? (
                      <button
                        type="button"
                        className="secondary"
                        disabled={cancel.isPending}
                        onClick={() => cancel.mutate(b.id!)}
                      >
                        {t('facilities.cancelBooking')}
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
        totalPages={list.data?.totalPages ?? 0}
        isFetching={list.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />
    </SurfaceCard>
  )
}
