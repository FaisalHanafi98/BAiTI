import { useEffect, useState } from 'react'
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
import { SPRING_GENTLE, SPRING_SNAPPY } from '../components/motion/MotionProvider'
import { Callout, FormField, PageHeader, SurfaceCard } from '../components/ui'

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
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  const form = useForm<z.infer<typeof preRegSchema>>({
    resolver: zodResolver(preRegSchema),
    defaultValues: { visitorName: '', visitDate: todayIsoDate() },
  })

  const create = useMutation({
    mutationFn: async (body: Schema['CreatePreRegistrationRequest']) =>
      (await api.post<Schema['PreRegistrationResponse']>('/api/visitor-pre-registrations', body)).data,
    onSuccess: async (res) => {
      await queries.invalidateQueries({ queryKey: ['visitors'] })
      setCopied(false)
      setIssued(res)
      form.reset({ visitorName: '', visitDate: todayIsoDate() })
    },
  })

  async function handleCopy(code: string) {
    try {
      await navigator.clipboard?.writeText(code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const blocked = isWriteUnconfirmed(create.error)
  const detail = describeError(create.error, 'visitors')

  return (
    <m.div
      className="bt-page-stack"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING_GENTLE}
    >
      <SurfaceCard>
        <PageHeader
          title={t('visitors.preRegister')}
          actions={
            browserSession.can('VISITOR_PREREG_READ_OWN') ? (
              <button type="button" className="secondary" onClick={() => navigate('/visitors/my')}>
                {t('visitors.myVisitors')}
              </button>
            ) : undefined
          }
        />

        {issued?.approvalCode && (
          <m.div
            className="bt-visitor-pass"
            role="status"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_SNAPPY}
          >
            <div className="bt-pass-top">
              <span className="bt-pass-badge">{t('visitors.passBadge')}</span>
              {issued.visitDate && <span className="bt-pass-date mono">{issued.visitDate}</span>}
            </div>
            <p className="bt-pass-prompt">{t('visitors.codeIssued', { date: issued.visitDate })}</p>
            <div className="bt-pass-code-row">
              <strong className="mono bt-pass-code">{issued.approvalCode}</strong>
              <button
                type="button"
                className="bt-pass-copy"
                onClick={() => void handleCopy(issued.approvalCode!)}
              >
                {t(copied ? 'copied' : 'copy')}
              </button>
            </div>
            {issued.visitorName && (
              <div className="bt-pass-visitor">
                <span>{t('visitors.passVisitor')}</span>
                <span>{issued.visitorName}</span>
              </div>
            )}
          </m.div>
        )}

        <form
          className="editor"
          noValidate
          onSubmit={form.handleSubmit((values) => {
            if (create.isPending || blocked) return
            setIssued(null)
            setCopied(false)
            create.mutate({ visitorName: values.visitorName.trim(), visitDate: values.visitDate })
          })}
        >
          {create.error ? (
            <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
              {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
            </Callout>
          ) : null}

          <FormField
            id="vis-name"
            label={t('visitors.visitorName')}
            error={form.formState.errors.visitorName ? t('errors.required') : undefined}
          >
            {({ inputProps }) => <input {...inputProps} {...form.register('visitorName')} />}
          </FormField>

          <FormField id="vis-date" label={t('visitors.visitDate')}>
            {({ inputProps }) => <input type="date" {...inputProps} {...form.register('visitDate')} />}
          </FormField>

          <div className="row">
            <button disabled={create.isPending || blocked}>
              {t(create.isPending ? 'saving' : 'visitors.issueCode')}
            </button>
          </div>
        </form>
      </SurfaceCard>
    </m.div>
  )
}
