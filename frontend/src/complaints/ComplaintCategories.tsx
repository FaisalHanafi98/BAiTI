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
        id="cat-name"
        label={t('name')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="cat-description" label={t('description')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('description')} />}
      </FormField>

      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked}>{t(pending ? 'saving' : 'save')}</button>
      </div>
    </form>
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

  const deleteBlocked = isWriteUnconfirmed(action.error)
  const deleteDetail = describeError(action.error, 'complaints')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('complaints.categories')}
        actions={
          <button
            type="button"
            disabled={action.isPending}
            onClick={(e) => edit({ mode: 'create' }, e.currentTarget)}
          >
            {t('complaints.newCategory')}
          </button>
        }
      />

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      {categories.isPending && <Skeleton lines={3} />}
      {categories.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(categories.error, 'complaints').key)}</span>
            <button type="button" className="secondary" onClick={() => void categories.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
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
                          type="button"
                          className="secondary"
                          aria-label={t('editNamed', { name: cat.name })}
                          onClick={(e) => edit({ mode: 'edit', record: cat }, e.currentTarget)}
                        >
                          {t('edit')}
                        </button>
                        <button
                          type="button"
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
          <EmptyState title={t('complaints.categoriesEmpty')} />
        ))}

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'edit'}
        title={t(
          editor?.mode === 'edit' ? 'complaints.editCategory' : 'complaints.newCategory',
        )}
        pending={action.isPending}
        onClose={() => edit()}
      >
        {editor && editor.mode !== 'delete' && (
          <CategoryEditor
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
              <p>
                {t(deleteBlocked ? 'errors.writeUnconfirmed' : deleteDetail.key, deleteDetail)}
              </p>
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
