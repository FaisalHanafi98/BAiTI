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
type Category = Schema['ComplaintCategoryResponse']
type Resident = Schema['ResidentResponse']
type Detail = Schema['ComplaintDetailResponse']

const api = browserSession.api
const submitSchema = z.object({
  categoryId: z.string().min(1, 'errors.required'),
  residentId: z.string().optional(),
  title: z
    .string()
    .refine((v) => v.trim().length > 0 && v.trim().length <= 200, 'errors.required'),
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

export function SubmitComplaint() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const canBehalf =
    browserSession.can('COMPLAINT_PROGRESS') && browserSession.can('RESIDENT_READ_ALL')
  const categories = useQuery({
    queryKey: ['complaints', 'categories'],
    queryFn: async ({ signal }) =>
      (await api.get<Category[]>('/api/complaint-categories', { signal })).data,
  })
  const residents = useQuery({
    queryKey: ['people', 'resident-options', 'ACTIVE'],
    enabled: canBehalf,
    queryFn: ({ signal }) => fetchActiveResidents(signal),
  })
  const form = useForm({
    resolver: zodResolver(submitSchema),
    defaultValues: { categoryId: '', residentId: '', title: '', description: '' },
  })
  const submit = useMutation({
    mutationFn: async (body: Schema['CreateComplaintRequest']) =>
      (await api.post<Detail>('/api/complaints', body)).data,
    onSuccess: async (created) => {
      await queries.invalidateQueries({ queryKey: ['complaints'] })
      if (created.id) navigate(`/complaints/${created.id}`)
    },
  })
  const blocked = isWriteUnconfirmed(submit.error)
  const detail = describeError(submit.error, 'complaints')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('complaints.submitTitle')}
        actions={
          <button
            type="button"
            className="secondary"
            onClick={() =>
              navigate(browserSession.can('COMPLAINT_READ_ALL') ? '/complaints' : '/complaints/my')
            }
          >
            {t('complaints.backToList')}
          </button>
        }
      />

      <form
        className="editor"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          if (submit.isPending || blocked) return
          submit.mutate({
            categoryId: values.categoryId,
            title: values.title.trim(),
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

        <FormField
          id="cmp-category"
          label={t('complaints.category')}
          error={form.formState.errors.categoryId ? t('errors.required') : undefined}
        >
          {({ inputProps }) => (
            <select {...inputProps} {...form.register('categoryId')}>
              <option value="">{t('complaints.selectCategory')}</option>
              {(categories.data ?? []).map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          )}
        </FormField>

        {canBehalf && (
          <FormField id="cmp-resident" label={t('complaints.residentOptional')}>
            {({ inputProps }) => (
              <select {...inputProps} {...form.register('residentId')}>
                <option value="">{t('complaints.ownResidency')}</option>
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
          id="cmp-title"
          label={t('complaints.title')}
          error={form.formState.errors.title ? t('errors.required') : undefined}
        >
          {({ inputProps }) => <input {...inputProps} {...form.register('title')} />}
        </FormField>

        <FormField
          id="cmp-details"
          label={t('complaints.details')}
          error={form.formState.errors.description ? t('errors.required') : undefined}
        >
          {({ inputProps }) => <textarea rows={4} {...inputProps} {...form.register('description')} />}
        </FormField>

        <div className="row">
          <button disabled={submit.isPending || blocked}>
            {t(submit.isPending ? 'saving' : 'complaints.submit')}
          </button>
        </div>
      </form>
    </SurfaceCard>
  )
}
