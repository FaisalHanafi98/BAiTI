import { useEffect, useRef, useState } from 'react'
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
type Role = Schema['RoleResponse']
type Permission = Schema['PermissionResponse']
type Editor = { mode: 'create' } | { mode: 'permissions' | 'delete'; role: Role }

const api = browserSession.api
const roleSchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  description: z.string().optional(),
})

function CreateRoleForm({
  permissions,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  permissions: Permission[]
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['CreateRoleRequest']) => void
}) {
  const { t } = useTranslation()
  const [selected, setSelected] = useState<string[]>([])
  useEscapeDismiss(pending, close)
  const form = useForm({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: '', description: '' },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'roles')
  function toggle(code: string) {
    setSelected((prev) => (prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]))
  }
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !blocked) {
          submit({
            name: values.name,
            description: values.description?.trim() || undefined,
            permissions: selected,
          })
        }
      })}
    >
      <h2>{t('people.newRole')}</h2>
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
        {t('people.roleName')}
        <input
          aria-invalid={!!form.formState.errors.name}
          aria-describedby={form.formState.errors.name ? 'role-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="role-name-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('description')}
        <input {...form.register('description')} />
      </label>
      <fieldset>
        <legend>{t('people.permissions')}</legend>
        {permissions.map((perm) => (
          <label key={perm.id} className="row">
            <input
              type="checkbox"
              checked={selected.includes(perm.code ?? '')}
              onChange={() => perm.code && toggle(perm.code)}
            />
            <span>{perm.code}</span>
          </label>
        ))}
      </fieldset>
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked}>{t(pending ? 'saving' : 'people.createRole')}</button>
      </div>
    </form>
  )
}

function PermissionEditor({
  role,
  permissions,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  role: Role
  permissions: Permission[]
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (codes: string[]) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const roleDetail = useQuery({
    queryKey: ['people', 'role-detail', role.id],
    queryFn: async ({ signal }) =>
      (await api.get<Schema['RoleDetailResponse']>(`/api/roles/${role.id}`, { signal })).data,
  })
  const [selected, setSelected] = useState<string[]>([])
  useEffect(() => {
    if (roleDetail.data?.permissions) setSelected(roleDetail.data.permissions)
  }, [roleDetail.data])
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'roles')
  function toggle(code: string) {
    setSelected((prev) => (prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code]))
  }
  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault()
        if (!pending && !blocked && roleDetail.data) submit(selected)
      }}
    >
      <h2>{t('people.editPermissionsFor', { name: role.name })}</h2>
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
      {roleDetail.isPending && <p role="status">{t('loading')}</p>}
      {roleDetail.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(roleDetail.error, 'roles').key)}</p>
        </div>
      )}
      {roleDetail.data && (
        <fieldset>
          <legend>{t('people.permissions')}</legend>
          {permissions.map((perm) => (
            <label key={perm.id} className="row">
              <input
                type="checkbox"
                checked={selected.includes(perm.code ?? '')}
                onChange={() => perm.code && toggle(perm.code)}
              />
              <span>{perm.code}</span>
            </label>
          ))}
        </fieldset>
      )}
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked || !roleDetail.data}>
          {t(pending ? 'saving' : 'people.savePermissions')}
        </button>
      </div>
    </form>
  )
}

function DeleteRolePanel({
  role,
  pending,
  error,
  reload,
  close,
  confirm,
}: {
  role: Role
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  confirm: () => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'roles')
  return (
    <section className="editor" aria-label={t('deleteConfirm', { name: role.name })}>
      <h3>{t('deleteConfirm', { name: role.name })}</h3>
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

export function Roles() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [page, setPage] = useState(0)
  const [editor, setEditor] = useState<Editor>()
  const [notice, setNotice] = useState('')
  const roles = useQuery({
    queryKey: ['people', 'roles', page],
    queryFn: async ({ signal }) =>
      (await api.get<Schema['PeoplePageRoleResponse']>('/api/roles', { params: { page, size: 20 }, signal })).data,
  })
  const permissions = useQuery({
    queryKey: ['people', 'permissions'],
    queryFn: async ({ signal }) =>
      (await api.get<Permission[]>('/api/roles/permissions', { signal })).data,
  })
  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }
  const action = useMutation({
    mutationFn: async (payload?: Schema['CreateRoleRequest'] | string[]) => {
      if (editor?.mode === 'create') {
        await api.post('/api/roles', payload)
      } else if (editor?.mode === 'permissions' && editor.role.id) {
        await api.put(`/api/roles/${editor.role.id}/permissions`, { permissions: payload })
      } else if (editor?.mode === 'delete' && editor.role.id) {
        await api.delete(`/api/roles/${editor.role.id}`)
      }
    },
    onSuccess: async () => {
      const mode = editor?.mode
      edit()
      setNotice(
        mode === 'create' ? 'people.roleCreated' : mode === 'delete' ? 'people.roleDeleted' : 'people.permissionsSaved',
      )
      await queries.invalidateQueries({ queryKey: ['people'] })
    },
  })
  async function reload() {
    await roles.refetch({ throwOnError: true })
    action.reset()
  }
  return (
    <section className="card">
      <div className="row between">
        <h1>{t('people.roles')}</h1>
        <button
          disabled={action.isPending || !permissions.data}
          onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
        >
          {t('people.newRole')}
        </button>
      </div>
      {notice && (
        <p className="callout" data-tone="notice" role="status">
          {t(notice)}
        </p>
      )}
      {editor?.mode === 'create' && (
        <CreateRoleForm
          permissions={permissions.data ?? []}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(body) => action.mutate(body)}
        />
      )}
      {editor?.mode === 'permissions' && (
        <PermissionEditor
          key={editor.role.id}
          role={editor.role}
          permissions={permissions.data ?? []}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(codes) => action.mutate(codes)}
        />
      )}
      {editor?.mode === 'delete' && (
        <DeleteRolePanel
          role={editor.role}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          confirm={() => action.mutate(undefined)}
        />
      )}
      {roles.isPending && <p role="status">{t('loading')}</p>}
      {roles.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t('people.rolesLoadFailed')}</p>
          <button className="secondary" onClick={() => void roles.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {roles.data &&
        (roles.data.content?.length ? (
          <div className="table-wrap">
            <table aria-label={t('people.roles')}>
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
                {roles.data.content.map((role) => (
                  <tr key={role.id}>
                    <td>{role.name}</td>
                    <td>{role.description ?? ''}</td>
                    <td>
                      <span className="status" data-status={role.system ? 'OCCUPIED' : 'VACANT'}>
                        {t(role.system ? 'people.systemRole' : 'people.customRole')}
                      </span>
                    </td>
                    <td>
                      <div className="row">
                        <button
                          className="secondary"
                          disabled={action.isPending || !permissions.data}
                          aria-label={t('people.editPermissionsFor', { name: role.name })}
                          onClick={(event) => edit({ mode: 'permissions', role }, event.currentTarget)}
                        >
                          {t('people.editPermissions')}
                        </button>
                        {!role.system && (
                          <button
                            className="secondary"
                            disabled={action.isPending}
                            aria-label={t('deleteNamed', { name: role.name })}
                            onClick={(event) => edit({ mode: 'delete', role }, event.currentTarget)}
                          >
                            {t('remove')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null)}
      <div className="row">
        <button
          className="secondary"
          disabled={page === 0 || roles.isFetching || action.isPending}
          onClick={() => setPage(page - 1)}
        >
          {t('previous')}
        </button>
        <span>{t('page', { current: page + 1, total: Math.max(1, roles.data?.totalPages ?? 0) })}</span>
        <button
          className="secondary"
          disabled={roles.isFetching || action.isPending || page + 1 >= (roles.data?.totalPages ?? 0)}
          onClick={() => setPage(page + 1)}
        >
          {t('next')}
        </button>
      </div>
    </section>
  )
}
