import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { useEscapeDismiss } from '../property/Editors'
import { FacilityStatusChip } from './FacilityBadges'

type Schema = components['schemas']
type Facility = Schema['FacilityResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: Facility }

const api = browserSession.api
const facilitySchema = z.object({
  name: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 120, 'errors.required'),
  location: z.string().optional(),
  capacity: z.string().optional(),
  rules: z.string().optional(),
  status: z.enum(['AVAILABLE', 'MAINTENANCE', 'CLOSED']),
})

function FacilityEditor({
  record,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  record?: Facility
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['FacilityRequest']) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const form = useForm<z.infer<typeof facilitySchema>>({
    resolver: zodResolver(facilitySchema),
    defaultValues: {
      name: record?.name ?? '',
      location: record?.location ?? '',
      capacity: record?.capacity ? String(record.capacity) : '',
      rules: record?.rules ?? '',
      status: (record?.status as 'AVAILABLE' | 'MAINTENANCE' | 'CLOSED') ?? 'AVAILABLE',
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'facilities')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (pending || blocked) return
        const parsedCap = values.capacity?.trim() ? Number(values.capacity.trim()) : undefined
        submit({
          name: values.name.trim(),
          location: values.location?.trim() || undefined,
          capacity: parsedCap && Number.isFinite(parsedCap) && parsedCap > 0 ? Math.floor(parsedCap) : undefined,
          rules: values.rules?.trim() || undefined,
          status: values.status,
        })
      })}
    >
      <h2>{t(record ? 'facilities.editFacility' : 'facilities.newFacility')}</h2>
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
          aria-describedby={form.formState.errors.name ? 'fac-name-err' : undefined}
          {...form.register('name')}
        />
      </label>
      {form.formState.errors.name && (
        <span className="error" id="fac-name-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('facilities.location')}
        <input {...form.register('location')} />
      </label>
      <label>
        {t('facilities.capacity')}
        <input type="number" min={1} {...form.register('capacity')} />
      </label>
      <label>
        {t('facilities.rules')}
        <textarea {...form.register('rules')} />
      </label>
      <label>
        {t('facilities.status')}
        <select {...form.register('status')}>
          <option value="AVAILABLE">{t('facilities.available')}</option>
          <option value="MAINTENANCE">{t('facilities.maintenance')}</option>
          <option value="CLOSED">{t('facilities.closed')}</option>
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

function DeleteFacility({
  record,
  pending,
  error,
  close,
  confirm,
}: {
  record: Facility
  pending: boolean
  error: unknown
  close: () => void
  confirm: () => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'facilities')
  return (
    <div className="editor" role="dialog" aria-modal="true">
      <p>{t('facilities.deleteConfirm', { name: record.name })}</p>
      {error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
        </div>
      ) : null}
      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button type="button" disabled={pending || blocked} onClick={confirm}>
          {t(pending ? 'deleting' : 'facilities.remove')}
        </button>
      </div>
    </div>
  )
}

export function FacilitiesPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState('')
  const [editor, setEditor] = useState<Editor | null>(null)
  const [notice, setNotice] = useState('')
  const canManage = browserSession.can('FACILITY_MANAGE')
  const canBook = browserSession.can('BOOKING_CREATE_OWN')

  const list = useQuery({
    queryKey: ['facilities', 'catalogue', page, status],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FacilityPageFacilityResponse']>('/api/facilities', {
          params: { page, size: 20, status: status || undefined },
          signal,
        })
      ).data,
  })

  const create = useMutation({
    mutationFn: async (body: Schema['FacilityRequest']) =>
      (await api.post<Facility>('/api/facilities', body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      setEditor(null)
      setNotice(t('facilities.saved'))
    },
  })
  const update = useMutation({
    mutationFn: async ({ id, body }: { id: string; body: Schema['FacilityRequest'] }) =>
      (await api.put<Facility>(`/api/facilities/${id}`, body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      setEditor(null)
      setNotice(t('facilities.saved'))
    },
  })
  const remove = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/facilities/${id}`)
    },
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['facilities'] })
      setEditor(null)
      setNotice(t('facilities.deleted'))
    },
  })

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('facilities.catalogue')}</h1>
        <div className="row">
          {canBook && (
            <button type="button" onClick={() => navigate('/facilities/book')}>
              {t('facilities.bookFacility')}
            </button>
          )}
          {canManage && (
            <button
              type="button"
              onClick={() => {
                create.reset()
                update.reset()
                remove.reset()
                setEditor({ mode: 'create' })
              }}
            >
              {t('facilities.add')}
            </button>
          )}
        </div>
      </div>

      {notice && <p role="status">{notice}</p>}

      <div className="row filters">
        <label>
          {t('facilities.filterStatus')}
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(0)
            }}
          >
            <option value="">{t('facilities.allStatuses')}</option>
            <option value="AVAILABLE">{t('facilities.available')}</option>
            <option value="MAINTENANCE">{t('facilities.maintenance')}</option>
            <option value="CLOSED">{t('facilities.closed')}</option>
          </select>
        </label>
      </div>

      {editor?.mode === 'create' && (
        <FacilityEditor
          pending={create.isPending}
          error={create.error}
          reload={() => list.refetch()}
          close={() => setEditor(null)}
          submit={(body) => create.mutate(body)}
        />
      )}
      {editor?.mode === 'edit' && (
        <FacilityEditor
          record={editor.record}
          pending={update.isPending}
          error={update.error}
          reload={() => list.refetch()}
          close={() => setEditor(null)}
          submit={(body) => {
            if (editor.record.id) update.mutate({ id: editor.record.id, body })
          }}
        />
      )}
      {editor?.mode === 'delete' && (
        <DeleteFacility
          record={editor.record}
          pending={remove.isPending}
          error={remove.error}
          close={() => setEditor(null)}
          confirm={() => {
            if (editor.record.id) remove.mutate(editor.record.id)
          }}
        />
      )}

      {list.isLoading && <p role="status">{t('loading')}</p>}
      {list.isError && <p role="alert">{t('errors.unavailable')}</p>}
      {list.data && (list.data.content?.length ?? 0) === 0 && <p>{t('facilities.emptyFacilities')}</p>}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <table>
          <thead>
            <tr>
              <th>{t('name')}</th>
              <th>{t('facilities.location')}</th>
              <th>{t('facilities.capacity')}</th>
              <th>{t('facilities.status')}</th>
              <th>{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {list.data.content?.map((f) => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.location || '—'}</td>
                <td>{f.capacity ?? '—'}</td>
                <td>
                  <FacilityStatusChip status={f.status} />
                </td>
                <td className="row">
                  {canBook && f.status === 'AVAILABLE' && f.id && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => navigate(`/facilities/book?facilityId=${f.id}`)}
                    >
                      {t('facilities.bookSlot')}
                    </button>
                  )}
                  {canManage && (
                    <>
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          update.reset()
                          setEditor({ mode: 'edit', record: f })
                        }}
                      >
                        {t('facilities.edit')}
                      </button>
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          remove.reset()
                          setEditor({ mode: 'delete', record: f })
                        }}
                      >
                        {t('facilities.remove')}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {list.data && (list.data.totalPages ?? 0) > 1 && (
        <div className="row pager">
          <button type="button" className="secondary" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
            {t('previous')}
          </button>
          <span>{t('pageOf', { page: page + 1, total: list.data.totalPages })}</span>
          <button
            type="button"
            className="secondary"
            disabled={page + 1 >= (list.data.totalPages ?? 1)}
            onClick={() => setPage((p) => p + 1)}
          >
            {t('next')}
          </button>
        </div>
      )}
    </section>
  )
}
