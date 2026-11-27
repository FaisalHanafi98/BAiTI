import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'

type Schema = components['schemas']
const api = browserSession.api

const composeSchema = z.object({
  title: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 200, 'errors.required'),
  content: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 10000, 'errors.required'),
  targetAudience: z.enum(['ALL', 'OWNERS', 'TENANTS']),
})

export function ComposeAnnouncementPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const fileRef = useRef<HTMLInputElement>(null)

  const form = useForm<z.infer<typeof composeSchema>>({
    resolver: zodResolver(composeSchema),
    defaultValues: { title: '', content: '', targetAudience: 'ALL' },
  })

  const publish = useMutation({
    mutationFn: async (values: z.infer<typeof composeSchema>) => {
      const formData = new FormData()
      formData.append(
        'announcement',
        new Blob(
          [
            JSON.stringify({
              title: values.title.trim(),
              content: values.content.trim(),
              targetAudience: values.targetAudience,
            } satisfies Schema['AnnouncementRequest']),
          ],
          { type: 'application/json' },
        ),
      )
      const file = fileRef.current?.files?.[0]
      if (file) formData.append('attachment', file)
      return (await api.post<Schema['AnnouncementResponse']>('/api/announcements', formData)).data
    },
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['community'] })
      navigate('/community')
    },
  })

  const blocked = isWriteUnconfirmed(publish.error)
  const detail = describeError(publish.error, 'community')

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('communityHub.composeTitle')}</h1>
        <button type="button" className="secondary" onClick={() => navigate('/community')}>
          {t('communityHub.backToFeed')}
        </button>
      </div>

      <form
        className="editor"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          if (!publish.isPending && !blocked) publish.mutate(values)
        })}
      >
        {publish.error ? (
          <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
            <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          </div>
        ) : null}

        <label>
          {t('communityHub.title')}
          <input
            aria-invalid={!!form.formState.errors.title}
            aria-describedby={form.formState.errors.title ? 'ann-title-err' : undefined}
            {...form.register('title')}
          />
        </label>
        {form.formState.errors.title && (
          <span className="error" id="ann-title-err">
            {t('errors.required')}
          </span>
        )}

        <label>
          {t('communityHub.targetAudience')}
          <select {...form.register('targetAudience')}>
            <option value="ALL">{t('communityHub.allResidents')}</option>
            <option value="OWNERS">{t('communityHub.owners')}</option>
            <option value="TENANTS">{t('communityHub.tenants')}</option>
          </select>
        </label>

        <label>
          {t('communityHub.content')}
          <textarea
            aria-invalid={!!form.formState.errors.content}
            aria-describedby={form.formState.errors.content ? 'ann-content-err' : undefined}
            {...form.register('content')}
          />
        </label>
        {form.formState.errors.content && (
          <span className="error" id="ann-content-err">
            {t('errors.required')}
          </span>
        )}

        <label>
          {t('communityHub.attachmentOptional')}
          <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.pdf" />
        </label>

        <div className="row">
          <button disabled={publish.isPending || blocked}>{t(publish.isPending ? 'saving' : 'communityHub.publish')}</button>
        </div>
      </form>
    </section>
  )
}
