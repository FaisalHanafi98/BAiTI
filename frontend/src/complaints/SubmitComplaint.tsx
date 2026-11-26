import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
type Category = Schema['ComplaintCategoryResponse']
type Resident = Schema['ResidentResponse']
type Detail = Schema['ComplaintDetailResponse']

const api = browserSession.api
const submitSchema = z.object({
  categoryId: z.string().min(1, 'errors.required'),
  residentId: z.string().optional(),
  title: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 200, 'errors.required'),
  description: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 4000, 'errors.required'),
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
  const canBehalf = browserSession.can('COMPLAINT_PROGRESS') && browserSession.can('RESIDENT_READ_ALL')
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
    <section className="card">
      <div className="row between">
        <h1>{t('complaints.submitTitle')}</h1>
        <button
          type="button"
          className="secondary"
          onClick={() => navigate(browserSession.can('COMPLAINT_READ_ALL') ? '/complaints' : '/complaints/my')}
        >
          {t('complaints.backToList')}
        </button>
      </div>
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
          <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
            <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          </div>
        ) : null}
        <label>
          {t('complaints.category')}
          <select
            aria-invalid={!!form.formState.errors.categoryId}
            aria-describedby={form.formState.errors.categoryId ? 'cmp-cat-err' : undefined}
            {...form.register('categoryId')}
          >
            <option value="">{t('complaints.selectCategory')}</option>
            {(categories.data ?? []).map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </label>
        {form.formState.errors.categoryId && (
          <span className="error" id="cmp-cat-err">
            {t('errors.required')}
          </span>
        )}
        {canBehalf && (
          <label>
            {t('complaints.residentOptional')}
            <select {...form.register('residentId')}>
              <option value="">{t('complaints.ownResidency')}</option>
              {(residents.data ?? []).map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.unitNo})
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          {t('complaints.title')}
          <input
            aria-invalid={!!form.formState.errors.title}
            aria-describedby={form.formState.errors.title ? 'cmp-title-err' : undefined}
            {...form.register('title')}
          />
        </label>
        {form.formState.errors.title && (
          <span className="error" id="cmp-title-err">
            {t('errors.required')}
          </span>
        )}
        <label>
          {t('complaints.details')}
          <textarea
            aria-invalid={!!form.formState.errors.description}
            aria-describedby={form.formState.errors.description ? 'cmp-desc-err' : undefined}
            {...form.register('description')}
          />
        </label>
        {form.formState.errors.description && (
          <span className="error" id="cmp-desc-err">
            {t('errors.required')}
          </span>
        )}
        <div className="row">
          <button disabled={submit.isPending || blocked}>
            {t(submit.isPending ? 'saving' : 'complaints.submit')}
          </button>
        </div>
      </form>
    </section>
  )
}
