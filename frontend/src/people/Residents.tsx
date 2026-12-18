import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession, useSession } from '../auth/browser'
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
  email: z
    .string()
    .refine(
      (value) => !value.trim() || z.string().email().safeParse(value).success,
      'errors.email',
    ),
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
        id="res-unit"
        label={t('people.unitLabel')}
        error={form.formState.errors.unitId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('unitId')}>
            <option value="">{t('people.selectUnit')}</option>
            {units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.blockName} — {u.unitNo}
              </option>
            ))}
          </select>
        )}
      </FormField>

      {users.length > 0 && (
        <FormField id="res-user" label={t('people.portalAccount')}>
          {({ inputProps }) => (
            <select {...inputProps} {...form.register('userId')}>
              <option value="">{t('people.noPortalAccount')}</option>
              {users
                .filter((u) => u.status === 'ACTIVE' || u.id === record?.userId)
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
            </select>
          )}
        </FormField>
      )}

      <FormField
        id="res-name"
        label={t('name')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="res-phone" label={t('people.phone')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('phone')} />}
      </FormField>

      <FormField
        id="res-email"
        label={t('email')}
        error={form.formState.errors.email ? t('errors.email') : undefined}
      >
        {({ inputProps }) => <input type="email" {...inputProps} {...form.register('email')} />}
      </FormField>

      <FormField id="res-type" label={t('people.residentType')}>
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('residentType')}>
            <option value="OWNER">{t('people.owner')}</option>
            <option value="TENANT">{t('people.tenant')}</option>
          </select>
        )}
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

export function Residents() {
  const { t } = useTranslation()
  const session = useSession()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [page, setPage] = useState(0)
  const [unitId, setUnitId] = useState('')
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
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

  const blocked = isWriteUnconfirmed(action.error)
  const detail = describeError(action.error, 'people')
  const rawList = residents.data?.content ?? []
  const term = search.trim().toLowerCase()
  const filteredResidents =
    !guard && term
      ? rawList.filter((item) => {
          const full = fullResident(item)
          const name = (item.name ?? '').toLowerCase()
          const unitNo = (item.unitNo ?? '').toLowerCase()
          const blockName = full ? (item.blockName ?? '').toLowerCase() : ''
          return name.includes(term) || unitNo.includes(term) || blockName.includes(term)
        })
      : rawList

  return (
    <SurfaceCard>
      <PageHeader
        title={t('people.residents')}
        actions={
          canManage && !guard ? (
            <button
              type="button"
              disabled={action.isPending}
              onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
            >
              {t('people.newResident')}
            </button>
          ) : undefined
        }
      />

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      {!guard && (
        <div className="row filters">
          <FormField id="res-search" label={t('people.searchResidents')}>
            {({ inputProps }) => (
              <input
                {...inputProps}
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            )}
          </FormField>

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

      {residents.isPending && <Skeleton lines={4} />}
      {residents.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(residents.error, 'people').key)}</span>
            <button type="button" className="secondary" onClick={() => void residents.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}

      {residents.data &&
        (rawList.length === 0 ? (
          <EmptyState title={t('people.residentsEmpty')} />
        ) : filteredResidents.length === 0 ? (
          <EmptyState title={t('noData')} />
        ) : (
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
                {filteredResidents.map((item, idx) =>
                  fullResident(item) ? (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>
                        {item.blockName} — {item.unitNo}
                      </td>
                      <td>{t(item.residentType === 'OWNER' ? 'people.owner' : 'people.tenant')}</td>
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
                            type="button"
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
                                type="button"
                                className="secondary"
                                aria-label={t('editNamed', { name: item.name })}
                                onClick={(event) =>
                                  edit({ mode: 'edit', record: item }, event.currentTarget)
                                }
                              >
                                {t('edit')}
                              </button>
                              <button
                                type="button"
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
        ))}

      <Pagination
        page={page}
        totalPages={residents.data?.totalPages ?? 0}
        isFetching={residents.isFetching || action.isPending}
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'edit' || editor?.mode === 'family'}
        title={
          editor?.mode === 'family'
            ? t('people.familyFor', { name: editor.record.name })
            : t(editor?.mode === 'edit' ? 'people.editResident' : 'people.newResident')
        }
        pending={action.isPending}
        onClose={() => edit()}
      >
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
        {editor?.mode === 'family' && editor.record.id && (
          <FamilySection
            residentId={editor.record.id}
            mutable={canManage && editor.record.status === 'ACTIVE'}
          />
        )}
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'move-out'}
        title={
          editor?.mode === 'move-out'
            ? t('people.moveOutFor', { name: editor.record.name })
            : ''
        }
        description={t('people.moveOutHelp')}
        tone="danger"
        confirmLabel={t('people.confirmMoveOut')}
        pending={action.isPending}
        confirmDisabled={blocked}
        error={
          editor?.mode === 'move-out' && action.error ? (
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
    </SurfaceCard>
  )
}
