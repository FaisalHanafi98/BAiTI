import { useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { m } from 'motion/react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { SPRING_GENTLE } from '../components/motion/MotionProvider'
import { Callout, FormField, PageHeader, SurfaceCard } from '../components/ui'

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
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          title={t('communityHub.composeTitle')}
          actions={
            <button type="button" className="secondary" onClick={() => navigate('/community')}>
              {t('communityHub.backToFeed')}
            </button>
          }
        />

        <form
          className="editor"
          noValidate
          onSubmit={form.handleSubmit((values) => {
            if (!publish.isPending && !blocked) publish.mutate(values)
          })}
        >
          {publish.error ? (
            <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
              {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
            </Callout>
          ) : null}

          <FormField
            id="ann-title"
            label={t('communityHub.title')}
            error={form.formState.errors.title ? t('errors.required') : undefined}
          >
            {({ inputProps }) => <input {...inputProps} {...form.register('title')} />}
          </FormField>

          <FormField id="ann-audience" label={t('communityHub.targetAudience')}>
            {({ inputProps }) => (
              <select {...inputProps} {...form.register('targetAudience')}>
                <option value="ALL">{t('communityHub.allResidents')}</option>
                <option value="OWNERS">{t('communityHub.owners')}</option>
                <option value="TENANTS">{t('communityHub.tenants')}</option>
              </select>
            )}
          </FormField>

          <FormField
            id="ann-content"
            label={t('communityHub.content')}
            error={form.formState.errors.content ? t('errors.required') : undefined}
          >
            {({ inputProps }) => <textarea rows={5} {...inputProps} {...form.register('content')} />}
          </FormField>

          <FormField id="ann-attachment" label={t('communityHub.attachmentOptional')}>
            {({ inputProps }) => (
              <input {...inputProps} ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.pdf" />
            )}
          </FormField>

          <div className="row">
            <button disabled={publish.isPending || blocked}>
              {t(publish.isPending ? 'saving' : 'communityHub.publish')}
            </button>
          </div>
        </form>
      </SurfaceCard>
    </m.div>
  )
}
