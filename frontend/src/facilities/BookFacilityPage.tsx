import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { m } from 'motion/react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { SPRING_GENTLE } from '../components/motion/MotionProvider'
import { Callout, FormField, PageHeader, Skeleton, SurfaceCard } from '../components/ui'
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
  const selectedSlot = form.watch('timeSlot')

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
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          title={t('facilities.bookFacility')}
          actions={
            <button
              type="button"
              className="secondary"
              onClick={() => navigate('/facilities/my-bookings')}
            >
              {t('facilities.myBookings')}
            </button>
          }
        />

        <form
          className="editor bt-book-form"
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
            <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
              {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
            </Callout>
          ) : null}

          <FormField
            id="book-facility"
            label={t('facilities.facility')}
            error={form.formState.errors.facilityId ? t('errors.required') : undefined}
          >
            {({ inputProps }) => (
              <select {...inputProps} {...form.register('facilityId')}>
                <option value="">{t('facilities.selectFacility')}</option>
                {(facilities.data ?? []).map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} (
                    {f.status === 'AVAILABLE'
                      ? t('facilities.available')
                      : f.status === 'MAINTENANCE'
                        ? t('facilities.maintenance')
                        : t('facilities.closed')}
                    )
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField
            id="book-date"
            label={t('facilities.bookingDate')}
            error={form.formState.errors.bookingDate ? t('errors.required') : undefined}
          >
            {({ inputProps }) => (
              <input type="date" {...inputProps} {...form.register('bookingDate')} />
            )}
          </FormField>

          <FormField id="book-slot" label={t('facilities.timeSlot')}>
            {({ inputProps }) => (
              <select {...inputProps} {...form.register('timeSlot')}>
                {STANDARD_TIME_SLOTS.map((slot) => {
                  const taken = takenMap.get(slot)
                  return (
                    <option key={slot} value={slot}>
                      {taken
                        ? `${slot} — ${t('facilities.slotReserved', { status: taken })}`
                        : `${slot} — ${t('facilities.slotOpen')}`}
                    </option>
                  )
                })}
              </select>
            )}
          </FormField>

          {facilityId && bookingDate && (
            <div className="bt-slot-section">
              <h2>{t('facilities.daySlots')}</h2>
              {slots.isLoading ? (
                <Skeleton lines={2} />
              ) : (
                <div className="bt-slot-grid">
                  {STANDARD_TIME_SLOTS.map((slot) => {
                    const taken = takenMap.get(slot)
                    const isSelected = selectedSlot === slot
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={!!taken}
                        aria-pressed={isSelected}
                        data-selected={isSelected}
                        className="bt-slot-card secondary"
                        onClick={() =>
                          form.setValue('timeSlot', slot, { shouldValidate: true, shouldDirty: true })
                        }
                      >
                        <span className="bt-slot-time mono">{slot}</span>
                        <span
                          className="status"
                          data-status={taken ? 'WARNING' : 'OCCUPIED'}
                        >
                          {taken
                            ? t('facilities.slotReserved', { status: taken })
                            : t('facilities.slotOpen')}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          <div className="row">
            <button disabled={submit.isPending || blocked}>
              {t(submit.isPending ? 'saving' : 'facilities.submitBooking')}
            </button>
          </div>
        </form>
      </SurfaceCard>
    </m.div>
  )
}
