import { useState } from 'react'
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

function todayIsoDate() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const preRegSchema = z.object({
  visitorName: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 120, 'errors.required'),
  visitDate: z.string().min(1, 'errors.required'),
})

export function PreRegisterPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [issued, setIssued] = useState<Schema['PreRegistrationResponse'] | null>(null)

  const form = useForm<z.infer<typeof preRegSchema>>({
    resolver: zodResolver(preRegSchema),
    defaultValues: { visitorName: '', visitDate: todayIsoDate() },
  })

  const create = useMutation({
    mutationFn: async (body: Schema['CreatePreRegistrationRequest']) =>
      (await api.post<Schema['PreRegistrationResponse']>('/api/visitor-pre-registrations', body)).data,
    onSuccess: async (res) => {
      await queries.invalidateQueries({ queryKey: ['visitors'] })
      setIssued(res)
      form.reset({ visitorName: '', visitDate: todayIsoDate() })
    },
  })

  const blocked = isWriteUnconfirmed(create.error)
  const detail = describeError(create.error, 'visitors')

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('visitors.preRegister')}</h1>
        {browserSession.can('VISITOR_PREREG_READ_OWN') && (
          <button type="button" className="secondary" onClick={() => navigate('/visitors/my')}>
            {t('visitors.myVisitors')}
          </button>
        )}
      </div>

      {issued?.approvalCode && (
        <div className="callout" data-tone="info" role="status">
          <p>{t('visitors.codeIssued', { date: issued.visitDate })}</p>
          <p>
            <strong>{issued.approvalCode}</strong>
          </p>
        </div>
      )}

      <form
        className="editor"
        noValidate
        onSubmit={form.handleSubmit((values) => {
          if (create.isPending || blocked) return
          setIssued(null)
          create.mutate({ visitorName: values.visitorName.trim(), visitDate: values.visitDate })
        })}
      >
        {create.error ? (
          <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
            <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          </div>
        ) : null}

        <label>
          {t('visitors.visitorName')}
          <input
            aria-invalid={!!form.formState.errors.visitorName}
            aria-describedby={form.formState.errors.visitorName ? 'vis-name-err' : undefined}
            {...form.register('visitorName')}
          />
        </label>
        {form.formState.errors.visitorName && (
          <span className="error" id="vis-name-err">
            {t('errors.required')}
          </span>
        )}

        <label>
          {t('visitors.visitDate')}
          <input type="date" aria-invalid={!!form.formState.errors.visitDate} {...form.register('visitDate')} />
        </label>

        <div className="row">
          <button disabled={create.isPending || blocked}>
            {t(create.isPending ? 'saving' : 'visitors.issueCode')}
          </button>
        </div>
      </form>
    </section>
  )
}
