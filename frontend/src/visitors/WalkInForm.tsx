import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
const api = browserSession.api

const walkInSchema = z.object({
  residentId: z.string().min(1, 'errors.required'),
  name: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 120, 'errors.required'),
  vehicleNo: z.string().optional(),
  visitReason: z.string().optional(),
})

export function WalkInForm({ onCheckedIn }: { onCheckedIn: () => void }) {
  const { t } = useTranslation()
  const queries = useQueryClient()

  const hosts = useQuery({
    queryKey: ['visitors', 'host-residents'],
    queryFn: async ({ signal }) =>
      (await api.get<Schema['HostResidentView'][]>('/api/visitors/hosts', { signal })).data,
  })

  const form = useForm<z.infer<typeof walkInSchema>>({
    resolver: zodResolver(walkInSchema),
    defaultValues: { residentId: '', name: '', vehicleNo: '', visitReason: '' },
  })

  const checkIn = useMutation({
    mutationFn: async (body: Schema['CheckInVisitorRequest']) =>
      (await api.post<Schema['VisitorResponse']>('/api/visitors/check-in', body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['visitors'] })
      form.reset({ residentId: '', name: '', vehicleNo: '', visitReason: '' })
      onCheckedIn()
    },
  })

  const blocked = isWriteUnconfirmed(checkIn.error)
  const detail = describeError(checkIn.error, 'visitors')

  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (checkIn.isPending || blocked) return
        checkIn.mutate({
          residentId: values.residentId,
          name: values.name.trim(),
          vehicleNo: values.vehicleNo?.trim() || undefined,
          visitReason: values.visitReason?.trim() || undefined,
        })
      })}
    >
      <h2>{t('visitors.walkInTitle')}</h2>
      {checkIn.error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
        </div>
      ) : null}

      <label>
        {t('visitors.hostResident')}
        <select aria-invalid={!!form.formState.errors.residentId} {...form.register('residentId')}>
          <option value="">{t('visitors.selectHost')}</option>
          {(hosts.data ?? []).map((r) => (
            <option key={r.residentId} value={r.residentId}>
              {r.hostName} ({r.unitNo})
            </option>
          ))}
        </select>
      </label>

      <label>
        {t('visitors.visitorName')}
        <input aria-invalid={!!form.formState.errors.name} {...form.register('name')} />
      </label>

      <label>
        {t('visitors.vehicleOptional')}
        <input {...form.register('vehicleNo')} />
      </label>

      <label>
        {t('visitors.reasonOptional')}
        <input {...form.register('visitReason')} />
      </label>

      <div className="row">
        <button disabled={checkIn.isPending || blocked}>
          {t(checkIn.isPending ? 'saving' : 'visitors.checkInWalkIn')}
        </button>
      </div>
    </form>
  )
}
