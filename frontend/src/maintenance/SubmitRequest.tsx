import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { Callout, FormField, PageHeader, SurfaceCard } from '../components/ui'

type Schema = components['schemas']
type Resident = Schema['ResidentResponse']
type Maintenance = Schema['MaintenanceResponse']

const api = browserSession.api
const requestSchema = z.object({
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  residentId: z.string().optional(),
  description: z
    .string()
    .refine((v) => v.trim().length > 0 && v.trim().length <= 4000, 'errors.required'),
})

async function fetchActiveResidents(signal: AbortSignal) {
  const out: Resident[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PeoplePageResidentView']>('/api/residents', {
      params: { page, size: 100, status: 'ACTIVE' },
      signal,
    })
    out.push(...((data.content ?? []) as Resident[]))
    total = data.totalPages ?? 0
    page++
  }
  return out
}

export function SubmitRequest() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const canBehalf =
    browserSession.can('MAINTENANCE_PROGRESS') && browserSession.can('RESIDENT_READ_ALL')
  const residents = useQuery({
    queryKey: ['people', 'resident-options', 'ACTIVE'],
    enabled: canBehalf,
    queryFn: ({ signal }) => fetchActiveResidents(signal),
  })
  const form = useForm<z.infer<typeof requestSchema>>({
    resolver: zodResolver(requestSchema),
    defaultValues: { priority: 'MEDIUM', residentId: '', description: '' },
  })
  const submit = useMutation({
    mutationFn: async (body: Schema['CreateMaintenanceRequest']) =>
      (await api.post<Maintenance>('/api/maintenance-requests', body)).data,
    onSuccess: async (created) => {
      await queries.invalidateQueries({ queryKey: ['maintenance'] })
      if (created.id) navigate(`/maintenance/${created.id}`)
    },
  })
  const blocked = isWriteUnconfirmed(submit.error)
  const detail = describeError(submit.error, 'maintenance')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('maintenance.submitTitle')}
        actions={
          <button
            type="button"
            className="secondary"
            onClick={() =>
              navigate(
                browserSession.can('MAINTENANCE_READ_ALL') ? '/maintenance' : '/maintenance/my',
              )
            }
          >
            {t('maintenance.backToList')}
          </button>
        }
      />

      <form
        className="editor"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          if (submit.isPending || blocked) return
          submit.mutate({
            priority: values.priority,
            description: values.description.trim(),
            residentId: values.residentId?.trim() || undefined,
          })
        })}
      >
        {submit.error ? (
          <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
            {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
          </Callout>
        ) : null}

        <FormField id="mnt-priority" label={t('maintenance.priority')}>
          {({ inputProps }) => (
            <select {...inputProps} {...form.register('priority')}>
              <option value="LOW">{t('maintenance.low')}</option>
              <option value="MEDIUM">{t('maintenance.medium')}</option>
              <option value="HIGH">{t('maintenance.high')}</option>
              <option value="URGENT">{t('maintenance.urgent')}</option>
            </select>
          )}
        </FormField>

        {canBehalf && (
          <FormField id="mnt-resident" label={t('maintenance.residentOptional')}>
            {({ inputProps }) => (
              <select {...inputProps} {...form.register('residentId')}>
                <option value="">{t('maintenance.ownResidency')}</option>
                {(residents.data ?? []).map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.unitNo})
                  </option>
                ))}
              </select>
            )}
          </FormField>
        )}

        <FormField
          id="mnt-description"
          label={t('maintenance.description')}
          error={form.formState.errors.description ? t('errors.required') : undefined}
        >
          {({ inputProps }) => (
            <textarea rows={4} {...inputProps} {...form.register('description')} />
          )}
        </FormField>

        <div className="row">
          <button disabled={submit.isPending || blocked}>
            {t(submit.isPending ? 'saving' : 'maintenance.submit')}
          </button>
        </div>
      </form>
    </SurfaceCard>
  )
}
