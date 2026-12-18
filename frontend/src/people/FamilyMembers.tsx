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
  Skeleton,
  SlideOverDrawer,
} from '../components/ui'

type Schema = components['schemas']
type FamilyMember = Schema['FamilyMemberResponse']
type Entry = { mode: 'create' } | { mode: 'edit' | 'delete'; record: FamilyMember }

const api = browserSession.api
const familySchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  relationship: z.string().optional(),
  age: z
    .string()
    .optional()
    .refine((value) => {
      if (!value || !value.trim()) return true
      const n = Number(value)
      return Number.isInteger(n) && n >= 0 && n <= 150
    }, 'people.ageInvalid'),
  contactNo: z.string().optional(),
})

function FamilyEditor({
  record,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  record?: FamilyMember
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['FamilyMemberRequest']) => void
}) {
  const { t } = useTranslation()
  const form = useForm({
    resolver: zodResolver(familySchema),
    defaultValues: {
      name: record?.name ?? '',
      relationship: record?.relationship ?? '',
      age: record?.age !== undefined ? String(record.age) : '',
      contactNo: record?.contactNo ?? '',
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'people')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (pending || blocked) return
        submit({
          name: values.name,
          relationship: values.relationship?.trim() || undefined,
          age: values.age?.trim() ? Number(values.age.trim()) : undefined,
          contactNo: values.contactNo?.trim() || undefined,
        })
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
        id="fam-name"
        label={t('name')}
        error={
          form.formState.errors.name
            ? t(form.formState.errors.name.message ?? 'errors.required')
            : undefined
        }
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="fam-relationship" label={t('people.relationship')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('relationship')} />}
      </FormField>

      <FormField
        id="fam-age"
        label={t('people.age')}
        error={
          form.formState.errors.age
            ? t(form.formState.errors.age.message ?? 'people.ageInvalid')
            : undefined
        }
      >
        {({ inputProps }) => (
          <input type="number" min={0} max={150} {...inputProps} {...form.register('age')} />
        )}
      </FormField>

      <FormField id="fam-contact" label={t('people.contactNo')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('contactNo')} />}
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

export function FamilySection({
  residentId,
  title,
  mutable = true,
  onClose,
}: {
  residentId: string
  title?: string
  mutable?: boolean
  onClose?: () => void
}) {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [editor, setEditor] = useState<Entry>()
  const [notice, setNotice] = useState('')

  const members = useQuery({
    queryKey: ['people', 'family', residentId],
    queryFn: async ({ signal }) =>
      (await api.get<FamilyMember[]>(`/api/residents/${residentId}/family-members`, { signal }))
        .data,
  })

  function edit(next?: Entry, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }

  const action = useMutation({
    mutationFn: async (body?: Schema['FamilyMemberRequest']) => {
      if (editor?.mode === 'delete' && editor.record.id) {
        await api.delete(`/api/residents/${residentId}/family-members/${editor.record.id}`)
      } else if (editor?.mode === 'edit' && editor.record.id) {
        await api.put(`/api/residents/${residentId}/family-members/${editor.record.id}`, body)
      } else if (editor?.mode === 'create') {
        await api.post(`/api/residents/${residentId}/family-members`, body)
      }
    },
    onSuccess: async () => {
      const wasDelete = editor?.mode === 'delete'
      edit()
      setNotice(wasDelete ? 'people.familyDeleted' : 'people.familySaved')
      await queries.invalidateQueries({ queryKey: ['people', 'family', residentId] })
    },
  })

  async function reload() {
    await members.refetch({ throwOnError: true })
    action.reset()
  }

  const blocked = isWriteUnconfirmed(action.error)
  const detail = describeError(action.error, 'people')

  return (
    <section>
      <div className="row between">
        <h2>{title ?? t('people.family')}</h2>
        <div className="row">
          {mutable && (
            <button
              type="button"
              disabled={action.isPending}
              onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
            >
              {t('people.newFamilyMember')}
            </button>
          )}
          {onClose && (
            <button type="button" className="secondary" onClick={onClose}>
              {t('cancel')}
            </button>
          )}
        </div>
      </div>

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      {members.isPending && <Skeleton lines={3} />}
      {members.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(members.error, 'people').key)}</span>
            <button type="button" className="secondary" onClick={() => void members.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}

      {members.data &&
        (members.data.length ? (
          <div className="table-wrap">
            <table aria-label={t('people.family')}>
              <thead>
                <tr>
                  {(
                    ['name', 'people.relationship', 'people.age', 'people.contactNo', 'actions'] as const
                  ).map((key) => (
                    <th scope="col" key={key}>
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.data.map((member) => (
                  <tr key={member.id}>
                    <td>{member.name}</td>
                    <td>{member.relationship ?? ''}</td>
                    <td className="tabular">{member.age ?? ''}</td>
                    <td className="mono">{member.contactNo ?? ''}</td>
                    <td>
                      {mutable && (
                        <div className="row">
                          <button
                            type="button"
                            className="secondary"
                            aria-label={t('editNamed', { name: member.name })}
                            onClick={(event) =>
                              edit({ mode: 'edit', record: member }, event.currentTarget)
                            }
                          >
                            {t('edit')}
                          </button>
                          <button
                            type="button"
                            className="secondary"
                            aria-label={t('deleteNamed', { name: member.name })}
                            onClick={(event) =>
                              edit({ mode: 'delete', record: member }, event.currentTarget)
                            }
                          >
                            {t('remove')}
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title={t('people.familyEmpty')} />
        ))}

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'edit'}
        title={t(
          editor?.mode === 'edit' ? 'people.editFamilyMember' : 'people.newFamilyMember',
        )}
        pending={action.isPending}
        onClose={() => edit()}
      >
        {editor && editor.mode !== 'delete' && (
          <FamilyEditor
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
        confirmDisabled={blocked}
        error={
          editor?.mode === 'delete' && action.error ? (
            <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
              <p>{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
              {blocked && (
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
    </section>
  )
}
