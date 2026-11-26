import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession, useSession } from '../auth/browser'
import { useEscapeDismiss } from '../property/Editors'
import { FamilySection } from './FamilyMembers'

type Schema = components['schemas']
type Resident = Schema['ResidentResponse']
type ResidentView = Schema['ResidentView']
type Unit = Schema['UnitResponse']
type User = Schema['UserResponse']
type Editor =
  | { mode: 'create' }
  | { mode: 'edit' | 'move-out' | 'family'; record: Resident }

const api = browserSession.api
const residentSchema = z.object({
  unitId: z.string().min(1, 'errors.required'),
  userId: z.string().optional(),
  name: z.string().refine((value) => value.trim().length > 0, 'errors.required'),
  phone: z.string().optional(),
  email: z.string().refine((value) => !value.trim() || z.string().email().safeParse(value).success, 'errors.email'),
  residentType: z.enum(['OWNER', 'TENANT']),
})

function fullResident(item: ResidentView): item is Resident & { id: string } {
  return 'id' in item && typeof item.id === 'string'
}

async function fetchAllUnits(signal: AbortSignal) {
  const out: Unit[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PropertyPageUnitView']>('/api/units', {
      params: { page, size: 100 },
      signal,
    })
    for (const item of data.content ?? []) {
      if ('id' in item && item.id) out.push(item)
    }
    total = data.totalPages ?? 0
    page++
  }
  return out
}

async function fetchAllUsers(signal: AbortSignal) {
  const out: User[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PeoplePageUserResponse']>('/api/users', {
      params: { page, size: 100 },
      signal,
    })
    out.push(...(data.content ?? []))
    total = data.totalPages ?? 0
    page++
  }
  return out
}

function ResidentEditor({
  record,
  units,
  users,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  record?: Resident
  units: Unit[]
  users: User[]
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['CreateResidentRequest']) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const form = useForm({
    resolver: zodResolver(residentSchema),
    defaultValues: {
      unitId: record?.unitId ?? '',
      userId: record?.userId ?? '',
      name: record?.name ?? '',
      phone: record?.phone ?? '',
      email: record?.email ?? '',
      residentType: (record?.residentType ?? 'OWNER') as 'OWNER' | 'TENANT',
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
          unitId: values.unitId,
          userId: values.userId?.trim() || undefined,
          name: values.name,
          phone: values.phone?.trim() || undefined,
          email: values.email?.trim() || undefined,
          residentType: values.residentType,
        })
      })}
    >
      <h2>{t(record ? 'people.editResident' : 'people.newResident')}</h2>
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
        {t('people.unitLabel')}
        <select
          aria-invalid={!!form.formState.errors.unitId}
          aria-describedby={form.formState.errors.unitId ? 'res-unit-err' : undefined}
          {...form.register('unitId')}
        >
          <option value="">{t('people.selectUnit')}</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              {u.blockName} — {u.unitNo}
            </option>
          ))}
        </select>
      </label>
      {form.formState.errors.unitId && (
        <span className="error" id="res-unit-err">
          {t('errors.required')}
        </span>
      )}
      {users.length > 0 && (
        <label>
          {t('people.portalAccount')}
          <select {...form.register('userId')}>
            <option value="">{t('people.noPortalAccount')}</option>
            {users
              .filter((u) => u.status === 'ACTIVE' || u.id === record?.userId)
              .map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
          </select>
        </label>
      )}
      <label>
        {t('name')}
        <input
          aria-invalid={!!form.formState.errors.name}
          aria-describedby={form.formState.errors.name ? 'res-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="res-name-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('people.phone')}
        <input {...form.register('phone')} />
      </label>
      <label>
        {t('email')}
        <input
          type="email"
          aria-invalid={!!form.formState.errors.email}
          aria-describedby={form.formState.errors.email ? 'res-email-err' : undefined}
          {...form.register('email')}
        />
      </label>
      {form.formState.errors.email && (
        <span className="error" id="res-email-err">
          {t('errors.email')}
        </span>
      )}
      <label>
        {t('people.residentType')}
        <select {...form.register('residentType')}>
          <option value="OWNER">{t('people.owner')}</option>
          <option value="TENANT">{t('people.tenant')}</option>
        </select>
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

function MoveOutPanel({
  resident,
  pending,
  error,
  reload,
  close,
  confirm,
}: {
  resident: Resident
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
    <section className="editor" aria-label={t('people.moveOutFor', { name: resident.name })}>
      <h2>{t('people.moveOutFor', { name: resident.name })}</h2>
      <p>{t('people.moveOutHelp')}</p>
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
          {t(pending ? 'saving' : 'people.confirmMoveOut')}
        </button>
      </div>
    </section>
  )
}

export function Residents() {
  const { t } = useTranslation()
  const session = useSession()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [page, setPage] = useState(0)
  const [unitId, setUnitId] = useState('')
  const [status, setStatus] = useState('')
  const [editor, setEditor] = useState<Editor>()
  const [notice, setNotice] = useState('')
  const guard = session.kind === 'signed-in' && session.user.role === 'Guard'
  const canManage = browserSession.can('RESIDENT_MANAGE')
  const canReadUnits = !guard && (browserSession.can('UNIT_READ_ALL') || canManage)
  const canReadUsers = !guard && browserSession.can('USER_MANAGE')

  const residents = useQuery({
    queryKey: ['people', 'residents', page, guard ? '' : unitId, guard ? '' : status],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['PeoplePageResidentView']>('/api/residents', {
          params: {
            page,
            size: 20,
            ...(guard ? {} : { unitId: unitId || undefined, status: status || undefined }),
          },
          signal,
        })
      ).data,
  })
  const units = useQuery({
    queryKey: ['property', 'unit-options'],
    enabled: canReadUnits,
    queryFn: ({ signal }) => fetchAllUnits(signal),
  })
  const users = useQuery({
    queryKey: ['people', 'user-options'],
    enabled: canReadUsers,
    queryFn: ({ signal }) => fetchAllUsers(signal),
  })

  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }

  const action = useMutation({
    mutationFn: async (body?: Schema['CreateResidentRequest']) => {
      if (editor?.mode === 'create') {
        await api.post('/api/residents', body)
      } else if (editor?.mode === 'edit' && editor.record.id) {
        await api.put(`/api/residents/${editor.record.id}`, body)
      } else if (editor?.mode === 'move-out' && editor.record.id) {
        await api.post(`/api/residents/${editor.record.id}/move-out`)
      }
    },
    onSuccess: async () => {
      const movedOut = editor?.mode === 'move-out'
      edit()
      setNotice(movedOut ? 'people.residentMovedOut' : 'people.residentSaved')
      await queries.invalidateQueries({ queryKey: ['people'] })
      await queries.invalidateQueries({ queryKey: ['property'] })
    },
  })

  async function reload() {
    await residents.refetch({ throwOnError: true })
    action.reset()
  }

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('people.residents')}</h1>
        {canManage && !guard && (
          <button
            disabled={action.isPending}
            onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
          >
            {t('people.newResident')}
          </button>
        )}
      </div>
      {notice && (
        <p className="callout" data-tone="notice" role="status">
          {t(notice)}
        </p>
      )}
      {!guard && (
        <div className="row filters">
          {canReadUnits && (
            <label>
              {t('people.filterUnit')}
              <select
                value={unitId}
                onChange={(event) => {
                  setUnitId(event.target.value)
                  setPage(0)
                }}
              >
                <option value="">{t('people.allUnits')}</option>
                {(units.data ?? []).map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.blockName} — {u.unitNo}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label>
            {t('people.filterStatus')}
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value)
                setPage(0)
              }}
            >
              <option value="">{t('people.allResidents')}</option>
              <option value="ACTIVE">{t('people.active')}</option>
              <option value="MOVED_OUT">{t('people.movedOut')}</option>
            </select>
          </label>
        </div>
      )}
      {(editor?.mode === 'create' || editor?.mode === 'edit') && (
        <ResidentEditor
          key={editor.mode === 'edit' ? editor.record.id : 'new'}
          record={editor.mode === 'edit' ? editor.record : undefined}
          units={units.data ?? []}
          users={users.data ?? []}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(body) => action.mutate(body)}
        />
      )}
      {editor?.mode === 'move-out' && (
        <MoveOutPanel
          resident={editor.record}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          confirm={() => action.mutate(undefined)}
        />
      )}
      {editor?.mode === 'family' && editor.record.id && (
        <div className="editor">
          <FamilySection
            residentId={editor.record.id}
            title={t('people.familyFor', { name: editor.record.name })}
            mutable={canManage && editor.record.status === 'ACTIVE'}
            onClose={() => edit()}
          />
        </div>
      )}
      {residents.isPending && <p role="status">{t('people.residentsLoading')}</p>}
      {residents.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(residents.error, 'people').key)}</p>
          <button className="secondary" onClick={() => void residents.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {residents.data &&
        (residents.data.content?.length ? (
          <div className="table-wrap">
            <table aria-label={t('people.residents')}>
              <thead>
                <tr>
                  {(guard
                    ? (['name', 'unitNo'] as const)
                    : (['name', 'unitNo', 'people.residentType', 'people.status', 'actions'] as const)
                  ).map((key) => (
                    <th scope="col" key={key}>
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {residents.data.content.map((item, idx) =>
                  fullResident(item) ? (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>
                        {item.blockName} — {item.unitNo}
                      </td>
                      <td>
                        {t(item.residentType === 'OWNER' ? 'people.owner' : 'people.tenant')}
                      </td>
                      <td>
                        <span
                          className="status"
                          data-status={item.status === 'ACTIVE' ? 'OCCUPIED' : 'VACANT'}
                        >
                          {t(item.status === 'ACTIVE' ? 'people.active' : 'people.movedOut')}
                        </span>
                      </td>
                      <td>
                        <div className="row">
                          <button
                            className="secondary"
                            onClick={(event) =>
                              edit({ mode: 'family', record: item }, event.currentTarget)
                            }
                          >
                            {t('people.family')}
                          </button>
                          {canManage && item.status === 'ACTIVE' && (
                            <>
                              <button
                                className="secondary"
                                aria-label={t('editNamed', { name: item.name })}
                                onClick={(event) =>
                                  edit({ mode: 'edit', record: item }, event.currentTarget)
                                }
                              >
                                {t('edit')}
                              </button>
                              <button
                                className="secondary"
                                aria-label={t('people.moveOutFor', { name: item.name })}
                                onClick={(event) =>
                                  edit({ mode: 'move-out', record: item }, event.currentTarget)
                                }
                              >
                                {t('people.moveOut')}
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr key={idx}>
                      <td>{item.name}</td>
                      <td>{item.unitNo}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <p>{t('people.residentsEmpty')}</p>
        ))}
      <div className="row">
        <button
          className="secondary"
          disabled={page === 0 || residents.isFetching || action.isPending}
          onClick={() => setPage(page - 1)}
        >
          {t('previous')}
        </button>
        <span>
          {t('page', { current: page + 1, total: Math.max(1, residents.data?.totalPages ?? 0) })}
        </span>
        <button
          className="secondary"
          disabled={
            residents.isFetching ||
            action.isPending ||
            page + 1 >= (residents.data?.totalPages ?? 0)
          }
          onClick={() => setPage(page + 1)}
        >
          {t('next')}
        </button>
      </div>
    </section>
  )
}
