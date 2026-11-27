import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { BookingStatusChip } from './FacilityBadges'

type Schema = components['schemas']
const api = browserSession.api

export function BookingApprovalsPage() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [facilityId, setFacilityId] = useState('')
  const [status, setStatus] = useState('')
  const [bookingDate, setBookingDate] = useState('')
  const [note, setNote] = useState('')
  const [notice, setNotice] = useState('')
  const canApprove = browserSession.can('BOOKING_APPROVE')

  const facilities = useQuery({
    queryKey: ['facilities', 'filter-options'],
    enabled: browserSession.can('FACILITY_READ'),
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilityPageFacilityResponse']>('/api/facilities', {
          params: { page: 0, size: 100 },
          signal,
        })
      ).data.content ?? [],
  })

  const bookings = useQuery({
    queryKey: ['facilities', 'approvals', page, facilityId, status, bookingDate],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilityPageBookingResponse']>('/api/facility-bookings', {
          params: {
            page,
            size: 20,
            facilityId: facilityId || undefined,
            status: status || undefined,
            bookingDate: bookingDate || undefined,
          },
          signal,
        })
      ).data,
  })

  const decide = useMutation({
    mutationFn: async ({ id, decision }: { id: string; decision: 'APPROVED' | 'REJECTED' }) =>
      (
        await api.post<Schema['BookingResponse']>(`/api/facility-bookings/${id}/approval`, {
          decision,
          note: note.trim() || undefined,
        })
      ).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      setNote('')
      setNotice(t('facilities.bookingUpdated'))
    },
  })

  const blocked = isWriteUnconfirmed(decide.error)
  const detail = describeError(decide.error, 'facilities')

  return (
    <section className="card">
      <h1>{t('facilities.approvals')}</h1>
      {notice && <p role="status">{notice}</p>}
      {decide.error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
        </div>
      ) : null}

      <div className="row filters">
        <label>
          {t('facilities.filterFacility')}
          <select
            value={facilityId}
            onChange={(e) => {
              setFacilityId(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('facilities.allFacilities')}</option>
            {(facilities.data ?? []).map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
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
        <label>
          {t('facilities.filterDate')}
          <input
            type="date"
            value={bookingDate}
            onChange={(e) => {
              setBookingDate(e.target.value)
              setPage(0)
            }}
          />
        </label>
      </div>

      {canApprove && (
        <label>
          {t('facilities.decisionNote')}
          <input value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
      )}

      {bookings.isLoading && <p role="status">{t('loading')}</p>}
      {bookings.isError && <p role="alert">{t('errors.unavailable')}</p>}
      {bookings.data && (bookings.data.content?.length ?? 0) === 0 && <p>{t('facilities.emptyBookings')}</p>}
      {bookings.data && (bookings.data.content?.length ?? 0) > 0 && (
        <table>
          <thead>
            <tr>
              <th>{t('facilities.facility')}</th>
              <th>{t('facilities.resident')}</th>
              <th>{t('facilities.unit')}</th>
              <th>{t('facilities.bookingDate')}</th>
              <th>{t('facilities.timeSlot')}</th>
              <th>{t('facilities.status')}</th>
              <th>{t('facilities.approvedBy')}</th>
              <th>{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {bookings.data.content?.map((b) => (
              <tr key={b.id}>
                <td>{b.facilityName}</td>
                <td>{b.residentName}</td>
                <td>{b.unitNo}</td>
                <td>{b.bookingDate}</td>
                <td>{b.timeSlot}</td>
                <td>
                  <BookingStatusChip status={b.status} />
                </td>
                <td>{b.approvedByName || '—'}</td>
                <td className="row">
                  {canApprove && b.status === 'PENDING' && b.id ? (
                    <>
                      <button
                        type="button"
                        disabled={decide.isPending}
                        onClick={() => decide.mutate({ id: b.id!, decision: 'APPROVED' })}
                      >
                        {t('facilities.approve')}
                      </button>
                      <button
                        type="button"
                        className="secondary"
                        disabled={decide.isPending}
                        onClick={() => decide.mutate({ id: b.id!, decision: 'REJECTED' })}
                      >
                        {t('facilities.reject')}
                      </button>
                    </>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {bookings.data && (bookings.data.totalPages ?? 0) > 1 && (
        <div className="row pager">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t('previous')}
          </button>
          <span>{t('pageOf', { page: page + 1, total: bookings.data.totalPages })}</span>
          <button
            type="button"
            className="secondary"
            disabled={page + 1 >= (bookings.data.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t('next')}
          </button>
        </div>
      )}
    </section>
  )
}
