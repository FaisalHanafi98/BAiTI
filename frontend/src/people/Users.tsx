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
  Pagination,
  Skeleton,
  SlideOverDrawer,
  SurfaceCard,
} from '../components/ui'

type Schema = components['schemas']
type User = Schema['UserResponse']
type Role = Schema['RoleResponse']
type Editor = { mode: 'create' } | { mode: 'role' | 'deactivate'; user: User }
const api = browserSession.api

const accountSchema = z.object({
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  email: z.string().email('errors.email').max(320, 'errors.email'),
  roleId: z.string().min(1, 'errors.required'),
})

async function roleOptions(signal: AbortSignal) {
  const roles: Role[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PeoplePageRoleResponse']>('/api/roles', {
      params: { page, size: 100 },
      signal,
    })
    roles.push(...(data.content ?? []))
    total = data.totalPages ?? 0
    page++
  }
  return roles
}

function AccountForm({
  pending,
  blocked,
  errorAlert,
  roles,
  close,
  submit,
}: {
  pending: boolean
  blocked: boolean
  errorAlert?: React.ReactNode
  roles: Role[]
  close: () => void
  submit: (request: Schema['CreateUserRequest']) => void
}) {
  const { t } = useTranslation()
  const form = useForm({
    resolver: zodResolver(accountSchema),
    defaultValues: { name: '', email: '', roleId: '' },
  })
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !blocked) submit(values)
      })}
    >
      {errorAlert}
      <FormField
        id="user-name"
        label={t('name')}
        error={form.formState.errors.name?.message ? t(form.formState.errors.name.message) : undefined}
      >
        {({ inputProps }) => <input type="text" autoComplete="name" {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField
        id="user-email"
        label={t('email')}
        error={form.formState.errors.email?.message ? t(form.formState.errors.email.message) : undefined}
      >
        {({ inputProps }) => (
          <input type="email" autoComplete="email" {...inputProps} {...form.register('email')} />
        )}
      </FormField>

      <FormField
        id="user-role"
        label={t('role')}
        error={form.formState.errors.roleId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('roleId')}>
            <option value="">{t('people.selectRole')}</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <p className="muted">{t('people.firstUseHelp')}</p>
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked}>{t(pending ? 'saving' : 'people.create')}</button>
      </div>
    </form>
  )
}

function ChangeRoleForm({
  user,
  roles,
  pending,
  blocked,
  errorAlert,
  close,
  submit,
}: {
  user: User
  roles: Role[]
  pending: boolean
  blocked: boolean
  errorAlert?: React.ReactNode
  close: () => void
  submit: (roleId: string) => void
}) {
  const { t } = useTranslation()
  const [roleId, setRoleId] = useState(user.roleId ?? '')
  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault()
        if (!pending && !blocked && roleId) submit(roleId)
      }}
    >
      {errorAlert}
      <FormField id="user-change-role" label={t('role')}>
        {({ inputProps }) => (
          <select
            {...inputProps}
            value={roleId}
            required
            onChange={(event) => setRoleId(event.target.value)}
          >
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <div className="row">
        <button className="secondary" type="button" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button disabled={pending || blocked || !roleId}>{t(pending ? 'saving' : 'save')}</button>
      </div>
    </form>
  )
}

export function Users() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [editor, setEditor] = useState<Editor>()
  const [issued, setIssued] = useState<{ email: string; password: string }>()
  const [notice, setNotice] = useState('')

  const users = useQuery({
    queryKey: ['people', 'users', page],
    queryFn: async ({ signal }) =>
      (await api.get<Schema['PeoplePageUserResponse']>('/api/users', { params: { page, size: 20 }, signal })).data,
  })
  const roles = useQuery({
    queryKey: ['people', 'role-options'],
    queryFn: ({ signal }) => roleOptions(signal),
  })

  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }

  const action = useMutation({
    gcTime: 0,
    mutationFn: async (request: Schema['CreateUserRequest'] | string | undefined) => {
      if (editor?.mode === 'create') {
        const { data } = await api.post<Schema['CreatedUserResponse']>('/api/users', request)
        if (!data.temporaryPassword || !data.user?.email) throw new Error('Invalid account response')
        setIssued({ email: data.user.email, password: data.temporaryPassword })
      } else if (editor?.mode === 'role') {
        await api.put('/api/users/' + editor.user.id + '/role', { roleId: request })
      } else if (editor?.mode === 'deactivate') {
        await api.post('/api/users/' + editor.user.id + '/deactivate')
      }
    },
    onSuccess: () => {
      edit()
      setNotice('people.saved')
      void queries.invalidateQueries({ queryKey: ['people', 'users'] })
    },
  })

  const blocked = isWriteUnconfirmed(action.error)
  const error = describeError(action.error, 'people')
  const actionErrorBanner = action.isError ? (
    <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
      <p>
        {t(
          blocked
            ? editor?.mode === 'create'
              ? 'people.createUnconfirmed'
              : 'errors.writeUnconfirmed'
            : error.key,
          error,
        )}
      </p>
      {blocked && (
        <div>
          <button type="button" className="secondary" onClick={() => void users.refetch()}>
            {t('refreshView')}
          </button>
        </div>
      )}
    </Callout>
  ) : undefined

  const term = search.trim().toLowerCase()
  const rawList = users.data?.content ?? []
  const filteredUsers = term
    ? rawList.filter(
        (u) =>
          (u.name ?? '').toLowerCase().includes(term) ||
          (u.email ?? '').toLowerCase().includes(term) ||
          (u.roleName ?? '').toLowerCase().includes(term),
      )
    : rawList

  return (
    <SurfaceCard>
      <PageHeader
        title={t('people.users')}
        actions={
          <button
            type="button"
            disabled={action.isPending || !!issued || !roles.data?.length}
            onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
          >
            {t('people.newUser')}
          </button>
        }
      />

      {issued && (
        <section className="editor bt-credentials-card" aria-label={t('people.credentials')}>
          <h2>{t('people.createdFor', { email: issued.email })}</h2>
          <p>{t('people.passwordHelp')}</p>
          <label>
            {t('people.temporaryPassword')}
            <input
              readOnly
              className="mono"
              autoComplete="off"
              spellCheck={false}
              value={issued.password}
            />
          </label>
          <div className="row">
            <button
              type="button"
              className="secondary"
              onClick={() => {
                setIssued(undefined)
                trigger.current?.focus()
              }}
            >
              {t('people.dismissPassword')}
            </button>
          </div>
        </section>
      )}

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      <div className="row filters">
        <FormField id="users-search" label={t('people.searchUsers')}>
          {({ inputProps }) => (
            <input
              {...inputProps}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          )}
        </FormField>
      </div>

      {users.isPending && <Skeleton lines={4} />}
      {users.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t('people.loadFailed')}</span>
            <button type="button" className="secondary" onClick={() => void users.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}
      {roles.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t('people.rolesFailed')}</span>
            <button type="button" className="secondary" onClick={() => void roles.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}

      {users.data &&
        (rawList.length === 0 ? (
          <EmptyState title={t('people.empty')} />
        ) : filteredUsers.length === 0 ? (
          <EmptyState title={t('noData')} />
        ) : (
          <div className="table-wrap">
            <table aria-label={t('people.users')}>
              <thead>
                <tr>
                  {(['name', 'email', 'role', 'people.status', 'actions'] as const).map((key) => (
                    <th scope="col" key={key}>
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.roleName}</td>
                    <td>
                      <span
                        className="status"
                        data-status={user.status === 'ACTIVE' ? 'OCCUPIED' : 'VACANT'}
                      >
                        {t(user.status === 'ACTIVE' ? 'people.active' : 'people.inactive')}
                      </span>
                    </td>
                    <td>
                      <div className="row">
                        <button
                          type="button"
                          className="secondary"
                          disabled={action.isPending || !!issued || !roles.data?.length}
                          aria-label={t('people.changeRoleFor', { name: user.name })}
                          onClick={(event) => edit({ mode: 'role', user }, event.currentTarget)}
                        >
                          {t('people.changeRole')}
                        </button>
                        {user.status === 'ACTIVE' && (
                          <button
                            type="button"
                            className="secondary"
                            disabled={action.isPending || !!issued}
                            aria-label={t('people.deactivateFor', { name: user.name })}
                            onClick={(event) =>
                              edit({ mode: 'deactivate', user }, event.currentTarget)
                            }
                          >
                            {t('people.deactivate')}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

      <Pagination
        page={page}
        totalPages={users.data?.totalPages ?? 0}
        isFetching={users.isFetching || action.isPending}
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'role'}
        title={
          editor?.mode === 'role'
            ? t('people.changeRoleFor', { name: editor.user.name })
            : t('people.newUser')
        }
        pending={action.isPending}
        onClose={() => edit()}
      >
        {editor?.mode === 'create' && (
          <AccountForm
            pending={action.isPending}
            blocked={blocked}
            errorAlert={actionErrorBanner}
            roles={roles.data ?? []}
            close={() => edit()}
            submit={(body) => action.mutate(body)}
          />
        )}
        {editor?.mode === 'role' && (
          <ChangeRoleForm
            key={editor.user.id}
            user={editor.user}
            roles={roles.data ?? []}
            pending={action.isPending}
            blocked={blocked}
            errorAlert={actionErrorBanner}
            close={() => edit()}
            submit={(roleId) => action.mutate(roleId)}
          />
        )}
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'deactivate'}
        title={
          editor?.mode === 'deactivate'
            ? t('people.deactivateFor', { name: editor.user.name })
            : ''
        }
        description={t('people.deactivateHelp')}
        tone="danger"
        confirmLabel={t('people.deactivate')}
        pending={action.isPending}
        confirmDisabled={blocked}
        error={editor?.mode === 'deactivate' ? actionErrorBanner : undefined}
        onCancel={() => edit()}
        onConfirm={() => action.mutate(undefined)}
      />
    </SurfaceCard>
  )
}
