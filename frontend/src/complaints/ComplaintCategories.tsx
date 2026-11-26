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
type Category = Schema['ComplaintCategoryResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: Category }

const api = browserSession.api
const categorySchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  description: z.string().optional(),
})

function CategoryEditor({
  record,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  record?: Category
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['ComplaintCategoryRequest']) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const form = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: record?.name ?? '',
      description: record?.description ?? '',
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'complaints')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !blocked) {
          submit({
            name: values.name,
            description: values.description?.trim() || undefined,
          })
        }
      })}
    >
      <h2>{t(record ? 'complaints.editCategory' : 'complaints.newCategory')}</h2>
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
          aria-describedby={form.formState.errors.name ? 'cat-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="cat-name-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('description')}
        <input {...form.register('description')} />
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

function DeleteCategory({
  record,
  pending,
  error,
  reload,
  close,
  confirm,
}: {
  record: Category
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  confirm: () => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'complaints')
  return (
    <section className="editor" aria-label={t('deleteConfirm', { name: record.name })}>
      <h2>{t('deleteConfirm', { name: record.name })}</h2>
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

export function ComplaintCategories() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [editor, setEditor] = useState<Editor>()
  const [notice, setNotice] = useState('')

  const categories = useQuery({
    queryKey: ['complaints', 'categories'],
    queryFn: async ({ signal }) =>
      (await api.get<Category[]>('/api/complaint-categories', { signal })).data,
  })

  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }

  const action = useMutation({
    mutationFn: async (body?: Schema['ComplaintCategoryRequest']) => {
      if (editor?.mode === 'create') await api.post('/api/complaint-categories', body)
      else if (editor?.mode === 'edit' && editor.record.id) {
        await api.put(`/api/complaint-categories/${editor.record.id}`, body)
      } else if (editor?.mode === 'delete' && editor.record.id) {
        await api.delete(`/api/complaint-categories/${editor.record.id}`)
      }
    },
    onSuccess: async () => {
      const deleting = editor?.mode === 'delete'
      edit()
      setNotice(deleting ? 'complaints.categoryDeleted' : 'complaints.categorySaved')
      await queries.invalidateQueries({ queryKey: ['complaints', 'categories'] })
    },
  })

  async function reload() {
    await categories.refetch({ throwOnError: true })
    action.reset()
  }

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('complaints.categories')}</h1>
        <button disabled={action.isPending} onClick={(e) => edit({ mode: 'create' }, e.currentTarget)}>
          {t('complaints.newCategory')}
        </button>
      </div>
      {notice && (
        <p role="status" className="callout" data-tone="notice">
          {t(notice)}
        </p>
      )}
      {editor?.mode === 'create' && (
        <CategoryEditor
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(body) => action.mutate(body)}
        />
      )}
      {editor?.mode === 'edit' && (
        <CategoryEditor
          key={editor.record.id}
          record={editor.record}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(body) => action.mutate(body)}
        />
      )}
      {editor?.mode === 'delete' && (
        <DeleteCategory
          record={editor.record}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          confirm={() => action.mutate(undefined)}
        />
      )}
      {categories.isPending && <p role="status">{t('loading')}</p>}
      {categories.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(categories.error, 'complaints').key)}</p>
          <button className="secondary" onClick={() => void categories.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {categories.data &&
        (categories.data.length ? (
          <div className="table-wrap">
            <table aria-label={t('complaints.categories')}>
              <thead>
                <tr>
                  {(['name', 'description', 'actions'] as const).map((k) => (
                    <th scope="col" key={k}>
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {categories.data.map((cat) => (
                  <tr key={cat.id}>
                    <td>{cat.name}</td>
                    <td>{cat.description ?? '—'}</td>
                    <td>
                      <div className="row">
                        <button
                          className="secondary"
                          aria-label={t('editNamed', { name: cat.name })}
                          onClick={(e) => edit({ mode: 'edit', record: cat }, e.currentTarget)}
                        >
                          {t('edit')}
                        </button>
                        <button
                          className="secondary"
                          aria-label={t('deleteNamed', { name: cat.name })}
                          onClick={(e) => edit({ mode: 'delete', record: cat }, e.currentTarget)}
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
          <p>{t('complaints.categoriesEmpty')}</p>
        ))}
    </section>
  )
}
