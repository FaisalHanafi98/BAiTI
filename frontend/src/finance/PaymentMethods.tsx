import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import {
  Callout,
  ConfirmDialog,
  EmptyState,
  FormField,
  PageHeader,
  Skeleton,
  SlideOverDrawer,
  SurfaceCard,
} from '../components/ui'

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
      {error ? (
        <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
          <p>{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
          {blocked && (
            <button type="button" className="secondary" onClick={() => void reload()}>
              {t('refreshView')}
            </button>
          )}
        </Callout>
      ) : null}

      <FormField
        id="pm-name"
        label={t('name')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="pm-description" label={t('description')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('description')} />}
      </FormField>

      <label className="checkbox">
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

  const deleteBlocked = isWriteUnconfirmed(action.error)
  const deleteDetail = describeError(action.error, 'finance')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('finance.paymentMethods')}
        actions={
          <button
            type="button"
            disabled={action.isPending}
            onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
          >
            {t('finance.newMethod')}
          </button>
        }
      />

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      {methods.isPending && <Skeleton lines={3} />}
      {methods.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(methods.error, 'finance').key)}</span>
            <button type="button" className="secondary" onClick={() => void methods.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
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
                          type="button"
                          className="secondary"
                          aria-label={t('editNamed', { name: method.name })}
                          onClick={(event) =>
                            edit({ mode: 'edit', record: method }, event.currentTarget)
                          }
                        >
                          {t('edit')}
                        </button>
                        <button
                          type="button"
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
          <EmptyState title={t('finance.methodsEmpty')} />
        ))}

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'edit'}
        title={t(editor?.mode === 'edit' ? 'finance.editMethod' : 'finance.newMethod')}
        pending={action.isPending}
        onClose={() => edit()}
      >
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
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'delete'}
        title={t('deleteConfirm', { name: editor?.mode === 'delete' ? editor.record.name : '' })}
        tone="danger"
        confirmLabel={t('remove')}
        pending={action.isPending}
        confirmDisabled={deleteBlocked}
        error={
          editor?.mode === 'delete' && action.error ? (
            <Callout tone={deleteBlocked ? 'warning' : 'danger'} role="alert">
              <p>{t(deleteBlocked ? 'errors.writeUnconfirmed' : deleteDetail.key, deleteDetail)}</p>
              {deleteBlocked && (
                <button type="button" className="secondary" onClick={() => void reload()}>
                  {t('refreshView')}
                </button>
              )}
            </Callout>
          ) : undefined
        }
        onCancel={() => edit()}
        onConfirm={() => action.mutate(undefined)}
      />
    </SurfaceCard>
  )
}
