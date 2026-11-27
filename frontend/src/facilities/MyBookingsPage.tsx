import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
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
    <section className="card">
      <div className="row between">
        <h1>{t('facilities.myBookings')}</h1>
        {canBook && (
          <button type="button" onClick={() => navigate('/facilities/book')}>
            {t('facilities.bookFacility')}
          </button>
        )}
      </div>

      {notice && <p role="status">{notice}</p>}
      {cancel.error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
        </div>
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

      {list.isLoading && <p role="status">{t('loading')}</p>}
      {list.isError && <p role="alert">{t('errors.unavailable')}</p>}
      {list.data && (list.data.content?.length ?? 0) === 0 && <p>{t('facilities.emptyBookings')}</p>}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <table>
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
                <td>{b.facilityName}</td>
                <td>{b.bookingDate}</td>
                <td>{b.timeSlot}</td>
                <td>
                  <BookingStatusChip status={b.status} />
                </td>
                <td>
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
      )}

      {list.data && (list.data.totalPages ?? 0) > 1 && (
        <div className="row pager">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t('previous')}
          </button>
          <span>{t('pageOf', { page: page + 1, total: list.data.totalPages })}</span>
          <button
            type="button"
            className="secondary"
            disabled={page + 1 >= (list.data.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t('next')}
          </button>
        </div>
      )}
    </section>
  )
}
