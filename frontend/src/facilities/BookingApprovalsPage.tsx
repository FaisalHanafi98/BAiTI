import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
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
    <SurfaceCard>
      <PageHeader title={t('facilities.approvals')} />
      {notice && <Callout tone="notice">{notice}</Callout>}
      {decide.error ? (
        <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
          {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
        </Callout>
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
        <div className="row filters">
          <FormField id="booking-decision-note" label={t('facilities.decisionNote')}>
            {({ inputProps }) => (
              <input {...inputProps} value={note} onChange={(e) => setNote(e.target.value)} />
            )}
          </FormField>
        </div>
      )}

      {bookings.isLoading && <Skeleton lines={4} />}
      {bookings.isError && (
        <Callout tone="danger" role="alert">
          {t('errors.unavailable')}
        </Callout>
      )}
      {bookings.data && (bookings.data.content?.length ?? 0) === 0 && (
        <EmptyState title={t('facilities.emptyBookings')} />
      )}
      {bookings.data && (bookings.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
          <table aria-label={t('facilities.approvals')}>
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
                  <td className="mono">{b.bookingDate}</td>
                  <td className="mono">{b.timeSlot}</td>
                  <td>
                    <BookingStatusChip status={b.status} />
                  </td>
                  <td>{b.approvedByName || '—'}</td>
                  <td>
                    {canApprove && b.status === 'PENDING' && b.id ? (
                      <div className="row">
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
                      </div>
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
        totalPages={bookings.data?.totalPages ?? 0}
        isFetching={bookings.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />
    </SurfaceCard>
  )
}
