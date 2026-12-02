import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { defaultBookingDate, STANDARD_TIME_SLOTS } from './FacilityBadges'

type Schema = components['schemas']
type Booking = Schema['BookingResponse']

const api = browserSession.api
const bookingSchema = z.object({
  facilityId: z.string().min(1, 'errors.required'),
  bookingDate: z.string().min(1, 'errors.required'),
  timeSlot: z.string().min(1, 'errors.required'),
})

export function BookFacilityPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const queries = useQueryClient()
  const preselectedFacility = searchParams.get('facilityId') ?? ''

  const facilities = useQuery({
    queryKey: ['facilities', 'bookable'],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilityPageFacilityResponse']>('/api/facilities', {
          params: { page: 0, size: 100 },
          signal,
        })
      ).data.content ?? [],
  })

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      facilityId: preselectedFacility,
      bookingDate: defaultBookingDate(),
      timeSlot: STANDARD_TIME_SLOTS[0],
    },
  })

  const facilityId = form.watch('facilityId')
  const bookingDate = form.watch('bookingDate')

  useEffect(() => {
    const items = facilities.data ?? []
    if (!facilityId && items.length > 0) {
      const firstAvailable = items.find((f) => f.status === 'AVAILABLE') ?? items[0]
      if (firstAvailable?.id) form.setValue('facilityId', firstAvailable.id)
    }
  }, [facilities.data, facilityId, form])

  const slots = useQuery({
    queryKey: ['facilities', 'slots', facilityId, bookingDate],
    enabled: !!facilityId && !!bookingDate,
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilitySlotView'][]>(`/api/facilities/${facilityId}/slots`, {
          params: { date: bookingDate },
          signal,
        })
      ).data,
  })

  const takenMap = new Map((slots.data ?? []).map((s) => [s.timeSlot ?? '', s.status ?? 'PENDING']))

  const submit = useMutation({
    mutationFn: async (body: Schema['CreateBookingRequest']) =>
      (await api.post<Booking>('/api/facility-bookings', body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      navigate('/facilities/my-bookings')
    },
  })

  const blocked = isWriteUnconfirmed(submit.error)
  const detail = describeError(submit.error, 'facilities')

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('facilities.bookFacility')}</h1>
        <button type="button" className="secondary" onClick={() => navigate('/facilities/my-bookings')}>
          {t('facilities.myBookings')}
        </button>
      </div>

      <form
        className="editor"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          if (submit.isPending || blocked) return
          submit.mutate({
            facilityId: values.facilityId,
            bookingDate: values.bookingDate,
            timeSlot: values.timeSlot,
          })
        })}
      >
        {submit.error ? (
          <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
            <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          </div>
        ) : null}

        <label>
          {t('facilities.facility')}
          <select
            aria-invalid={!!form.formState.errors.facilityId}
            {...form.register('facilityId')}
          >
            <option value="">{t('facilities.selectFacility')}</option>
            {(facilities.data ?? []).map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.status === 'AVAILABLE' ? t('facilities.available') : f.status === 'MAINTENANCE' ? t('facilities.maintenance') : t('facilities.closed')})
              </option>
            ))}
          </select>
        </label>

        <label>
          {t('facilities.bookingDate')}
          <input
            type="date"
            aria-invalid={!!form.formState.errors.bookingDate}
            {...form.register('bookingDate')}
          />
        </label>

        <label>
          {t('facilities.timeSlot')}
          <select aria-invalid={!!form.formState.errors.timeSlot} {...form.register('timeSlot')}>
            {STANDARD_TIME_SLOTS.map((slot) => {
              const taken = takenMap.get(slot)
              return (
                <option key={slot} value={slot}>
                  {taken ? `${slot} — ${t('facilities.slotReserved', { status: taken })}` : `${slot} — ${t('facilities.slotOpen')}`}
                </option>
              )
            })}
          </select>
        </label>

        {facilityId && bookingDate && (
          <div>
            <h2>{t('facilities.daySlots')}</h2>
            <ul>
              {STANDARD_TIME_SLOTS.map((slot) => {
                const taken = takenMap.get(slot)
                return (
                  <li key={slot}>
                    <span>{slot}</span>{' '}
                    <span className="status" data-status={taken ? 'WARNING' : 'OCCUPIED'}>
                      {taken ? t('facilities.slotReserved', { status: taken }) : t('facilities.slotOpen')}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <div className="row">
          <button disabled={submit.isPending || blocked}>{t(submit.isPending ? 'saving' : 'facilities.submitBooking')}</button>
        </div>
      </form>
    </section>
  )
}
