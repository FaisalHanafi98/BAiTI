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
  useEscapeDismiss(pending, close)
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
      <h3>{t(record ? 'people.editFamilyMember' : 'people.newFamilyMember')}</h3>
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
          aria-describedby={form.formState.errors.name ? 'fam-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="fam-name-err">
          {t(form.formState.errors.name.message ?? 'errors.required')}
        </span>
      )}
      <label>
        {t('people.relationship')}
        <input {...form.register('relationship')} />
      </label>
      <label>
        {t('people.age')}
        <input
          type="number"
          min={0}
          max={150}
          aria-invalid={!!form.formState.errors.age}
          aria-describedby={form.formState.errors.age ? 'fam-age-err' : undefined}
          {...form.register('age')}
        />
      </label>
      {form.formState.errors.age && (
        <span className="error" id="fam-age-err">
          {t(form.formState.errors.age.message ?? 'people.ageInvalid')}
        </span>
      )}
      <label>
        {t('people.contactNo')}
        <input {...form.register('contactNo')} />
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

function DeleteFamily({
  member,
  pending,
  error,
  reload,
  close,
  confirm,
}: {
  member: FamilyMember
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  confirm: () => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'people')
  return (
    <section className="editor" aria-label={t('deleteConfirm', { name: member.name })}>
      <h3>{t('deleteConfirm', { name: member.name })}</h3>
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
      (await api.get<FamilyMember[]>(`/api/residents/${residentId}/family-members`, { signal })).data,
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
  return (
    <section>
      <div className="row between">
        <h2>{title ?? t('people.family')}</h2>
        <div className="row">
          {mutable && (
            <button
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
      {notice && (
        <p className="callout" data-tone="notice" role="status">
          {t(notice)}
        </p>
      )}
      {editor?.mode === 'delete' && (
        <DeleteFamily
          member={editor.record}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          confirm={() => action.mutate(undefined)}
        />
      )}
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
      {members.isPending && <p role="status">{t('loading')}</p>}
      {members.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(members.error, 'people').key)}</p>
          <button className="secondary" onClick={() => void members.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {members.data &&
        (members.data.length ? (
          <div className="table-wrap">
            <table aria-label={t('people.family')}>
              <thead>
                <tr>
                  {(['name', 'people.relationship', 'people.age', 'people.contactNo', 'actions'] as const).map(
                    (key) => (
                      <th scope="col" key={key}>
                        {t(key)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {members.data.map((member) => (
                  <tr key={member.id}>
                    <td>{member.name}</td>
                    <td>{member.relationship ?? ''}</td>
                    <td>{member.age ?? ''}</td>
                    <td>{member.contactNo ?? ''}</td>
                    <td>
                      {mutable && (
                        <div className="row">
                          <button
                            className="secondary"
                            aria-label={t('editNamed', { name: member.name })}
                            onClick={(event) => edit({ mode: 'edit', record: member }, event.currentTarget)}
                          >
                            {t('edit')}
                          </button>
                          <button
                            className="secondary"
                            aria-label={t('deleteNamed', { name: member.name })}
                            onClick={(event) => edit({ mode: 'delete', record: member }, event.currentTarget)}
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
          <p>{t('people.familyEmpty')}</p>
        ))}
    </section>
  )
}
