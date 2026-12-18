import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { Callout, FormField } from '../components/ui'

type Schema = components['schemas']
const api = browserSession.api

const walkInSchema = z.object({
  residentId: z.string().min(1, 'errors.required'),
  name: z
    .string()
    .refine((v) => v.trim().length > 0 && v.trim().length <= 120, 'errors.required'),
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
      className="editor bt-guard-panel"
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
        <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
          {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
        </Callout>
      ) : null}

      <FormField
        id="walkin-host"
        label={t('visitors.hostResident')}
        error={form.formState.errors.residentId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('residentId')}>
            <option value="">{t('visitors.selectHost')}</option>
            {(hosts.data ?? []).map((r) => (
              <option key={r.residentId} value={r.residentId}>
                {r.hostName} ({r.unitNo})
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id="walkin-name"
        label={t('visitors.visitorName')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="walkin-vehicle" label={t('visitors.vehicleOptional')}>
        {({ inputProps }) => (
          <input {...inputProps} className="mono" {...form.register('vehicleNo')} />
        )}
      </FormField>

      <FormField id="walkin-reason" label={t('visitors.reasonOptional')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('visitReason')} />}
      </FormField>

      <div className="row">
        <button className="bt-guard-action" disabled={checkIn.isPending || blocked}>
          {t(checkIn.isPending ? 'saving' : 'visitors.checkInWalkIn')}
        </button>
      </div>
    </form>
  )
}
