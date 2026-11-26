import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { useEscapeDismiss } from '../property/Editors'

type Schema = components['schemas']
type PaymentMethod = Schema['PaymentMethodResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: PaymentMethod }

const api = browserSession.api
const methodSchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  description: z.string().optional(),
  active: z.boolean(),
})

function MethodEditor({
  record,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  record?: PaymentMethod
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['PaymentMethodRequest']) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const form = useForm({
    resolver: zodResolver(methodSchema),
    defaultValues: {
      name: record?.name ?? '',
      description: record?.description ?? '',
      active: record?.active ?? true,
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'finance')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !blocked) {
          submit({
            name: values.name,
            description: values.description?.trim() || undefined,
            active: values.active,
          })
        }
      })}
    >
      <h2>{t(record ? 'finance.editMethod' : 'finance.newMethod')}</h2>
      {error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          {blocked && (
            <button type="button" className="secondary" onClick={() => void reload()}>
              {t('refreshView')}
            </button>
          )}
        </div>
      ) : null}
      <label>
        {t('name')}
        <input
          aria-invalid={!!form.formState.errors.name}
          aria-describedby={form.formState.errors.name ? 'pm-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="pm-name-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('description')}
        <input {...form.register('description')} />
      </label>
      <label className="row">
        <input type="checkbox" {...form.register('active')} />
        <span>{t('people.active')}</span>
      </label>
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked}>{t(pending ? 'saving' : 'save')}</button>
      </div>
    </form>
  )
}

function DeleteMethod({
  record,
  pending,
  error,
  reload,
  close,
  confirm,
}: {
  record: PaymentMethod
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  confirm: () => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'finance')
  return (
    <section className="editor" aria-label={t('deleteConfirm', { name: record.name })}>
      <h3>{t('deleteConfirm', { name: record.name })}</h3>
      {error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          {blocked && (
            <button type="button" className="secondary" onClick={() => void reload()}>
              {t('refreshView')}
            </button>
          )}
        </div>
      ) : null}
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button type="button" className="danger" disabled={pending || blocked} onClick={confirm}>
          {t(pending ? 'saving' : 'remove')}
        </button>
      </div>
    </section>
  )
}

export function PaymentMethods() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [editor, setEditor] = useState<Editor>()
  const [notice, setNotice] = useState('')
  const methods = useQuery({
    queryKey: ['finance', 'payment-methods', 'all'],
    queryFn: async ({ signal }) =>
      (
        await api.get<PaymentMethod[]>('/api/payment-methods', {
          params: { includeInactive: true },
          signal,
        })
      ).data,
  })
  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }
  const action = useMutation({
    mutationFn: async (body?: Schema['PaymentMethodRequest']) => {
      if (editor?.mode === 'delete' && editor.record.id) {
        await api.delete(`/api/payment-methods/${editor.record.id}`)
      } else if (editor?.mode === 'edit' && editor.record.id) {
        await api.put(`/api/payment-methods/${editor.record.id}`, body)
      } else if (editor?.mode === 'create') {
        await api.post('/api/payment-methods', body)
      }
    },
    onSuccess: async () => {
      const wasDelete = editor?.mode === 'delete'
      edit()
      setNotice(wasDelete ? 'finance.methodDeleted' : 'finance.methodSaved')
      await queries.invalidateQueries({ queryKey: ['finance'] })
    },
  })
  async function reload() {
    await methods.refetch({ throwOnError: true })
    action.reset()
  }
  return (
    <section className="card">
      <div className="row between">
        <h1>{t('finance.paymentMethods')}</h1>
        <button
          disabled={action.isPending}
          onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
        >
          {t('finance.newMethod')}
        </button>
      </div>
      {notice && (
        <p className="callout" data-tone="notice" role="status">
          {t(notice)}
        </p>
      )}
      {editor?.mode === 'delete' && (
        <DeleteMethod
          record={editor.record}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          confirm={() => action.mutate(undefined)}
        />
      )}
      {editor && editor.mode !== 'delete' && (
        <MethodEditor
          key={editor.mode === 'edit' ? editor.record.id : 'new'}
          record={editor.mode === 'edit' ? editor.record : undefined}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(body) => action.mutate(body)}
        />
      )}
      {methods.isPending && <p role="status">{t('loading')}</p>}
      {methods.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(methods.error, 'finance').key)}</p>
          <button className="secondary" onClick={() => void methods.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {methods.data &&
        (methods.data.length ? (
          <div className="table-wrap">
            <table aria-label={t('finance.paymentMethods')}>
              <thead>
                <tr>
                  {(['name', 'description', 'people.status', 'actions'] as const).map((key) => (
                    <th scope="col" key={key}>
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {methods.data.map((method) => (
                  <tr key={method.id}>
                    <td>{method.name}</td>
                    <td>{method.description ?? ''}</td>
                    <td>
                      <span
                        className="status"
                        data-status={method.active ? 'OCCUPIED' : 'VACANT'}
                      >
                        {t(method.active ? 'people.active' : 'people.inactive')}
                      </span>
                    </td>
                    <td>
                      <div className="row">
                        <button
                          className="secondary"
                          aria-label={t('editNamed', { name: method.name })}
                          onClick={(event) =>
                            edit({ mode: 'edit', record: method }, event.currentTarget)
                          }
                        >
                          {t('edit')}
                        </button>
                        <button
                          className="secondary"
                          aria-label={t('deleteNamed', { name: method.name })}
                          onClick={(event) =>
                            edit({ mode: 'delete', record: method }, event.currentTarget)
                          }
                        >
                          {t('remove')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t('finance.methodsEmpty')}</p>
        ))}
    </section>
  )
}
