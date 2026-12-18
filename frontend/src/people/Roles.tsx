import { useEffect, useRef, useState } from 'react'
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
  FormField,
  PageHeader,
  Pagination,
  Skeleton,
  SlideOverDrawer,
  SurfaceCard,
} from '../components/ui'

type Schema = components['schemas']
type Role = Schema['RoleResponse']
type Permission = Schema['PermissionResponse']
type Editor = { mode: 'create' } | { mode: 'permissions' | 'delete'; role: Role }

const api = browserSession.api
const roleSchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  description: z.string().optional(),
})

function formatModuleLabel(raw?: string) {
  const clean = (raw ?? 'general').replace(/[_-]+/g, ' ').trim()
  return clean.charAt(0).toUpperCase() + clean.slice(1)
}

function groupPermissionsByModule(permissions: Permission[]) {
  const map = new Map<string, Permission[]>()
  for (const perm of permissions) {
    const group = formatModuleLabel(perm.module)
    const bucket = map.get(group) ?? []
    bucket.push(perm)
    map.set(group, bucket)
  }
  return Array.from(map.entries())
}

function PermissionGroups({
  permissions,
  selected,
  onToggle,
}: {
  permissions: Permission[]
  selected: string[]
  onToggle: (code: string) => void
}) {
  const grouped = groupPermissionsByModule(permissions)
  return (
    <div className="bt-perm-sections">
      {grouped.map(([group, perms]) => (
        <fieldset key={group} className="bt-perm-group">
          <legend>{group}</legend>
          <div className="bt-perm-grid">
            {perms.map((perm) => (
              <label key={perm.id} className="bt-perm-check">
                <input
                  type="checkbox"
                  checked={selected.includes(perm.code ?? '')}
                  onChange={() => perm.code && onToggle(perm.code)}
                />
                <span className="mono">{perm.code}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  )
}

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
  const form = useForm({
    resolver: zodResolver(roleSchema),
    defaultValues: { name: '', description: '' },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'roles')

  function toggle(code: string) {
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    )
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
        id="role-name"
        label={t('people.roleName')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="role-desc" label={t('description')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('description')} />}
      </FormField>

      <PermissionGroups permissions={permissions} selected={selected} onToggle={toggle} />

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
    setSelected((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    )
  }

  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault()
        if (!pending && !blocked && roleDetail.data) submit(selected)
      }}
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

      {roleDetail.isPending && <Skeleton lines={4} />}
      {roleDetail.isError && (
        <Callout tone="danger" role="alert">
          {t(describeError(roleDetail.error, 'roles').key)}
        </Callout>
      )}
      {roleDetail.data && (
        <PermissionGroups permissions={permissions} selected={selected} onToggle={toggle} />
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
        mode === 'create'
          ? 'people.roleCreated'
          : mode === 'delete'
            ? 'people.roleDeleted'
            : 'people.permissionsSaved',
      )
      await queries.invalidateQueries({ queryKey: ['people'] })
    },
  })

  async function reload() {
    await roles.refetch({ throwOnError: true })
    action.reset()
  }

  const deleteBlocked = isWriteUnconfirmed(action.error)
  const deleteDetail = describeError(action.error, 'roles')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('people.roles')}
        actions={
          <button
            type="button"
            disabled={action.isPending || !permissions.data}
            onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
          >
            {t('people.newRole')}
          </button>
        }
      />

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      {roles.isPending && <Skeleton lines={4} />}
      {roles.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t('people.rolesLoadFailed')}</span>
            <button type="button" className="secondary" onClick={() => void roles.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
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
                          type="button"
                          className="secondary"
                          disabled={action.isPending || !permissions.data}
                          aria-label={t('people.editPermissionsFor', { name: role.name })}
                          onClick={(event) =>
                            edit({ mode: 'permissions', role }, event.currentTarget)
                          }
                        >
                          {t('people.editPermissions')}
                        </button>
                        {!role.system && (
                          <button
                            type="button"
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

      <Pagination
        page={page}
        totalPages={roles.data?.totalPages ?? 0}
        isFetching={roles.isFetching || action.isPending}
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'permissions'}
        title={
          editor?.mode === 'permissions'
            ? t('people.editPermissionsFor', { name: editor.role.name })
            : t('people.newRole')
        }
        pending={action.isPending}
        onClose={() => edit()}
      >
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
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'delete'}
        title={t('deleteConfirm', { name: editor?.mode === 'delete' ? editor.role.name : '' })}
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
