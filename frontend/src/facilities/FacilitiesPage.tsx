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
import { FacilityStatusChip } from './FacilityBadges'

type Schema = components['schemas']
type Facility = Schema['FacilityResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: Facility }

const api = browserSession.api
const facilitySchema = z.object({
  name: z
    .string()
    .refine((v) => v.trim().length > 0 && v.trim().length <= 120, 'errors.required'),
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
          capacity:
            parsedCap && Number.isFinite(parsedCap) && parsedCap > 0
              ? Math.floor(parsedCap)
              : undefined,
          rules: values.rules?.trim() || undefined,
          status: values.status,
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
        id="fac-name"
        label={t('name')}
        error={form.formState.errors.name ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>

      <FormField id="fac-location" label={t('facilities.location')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('location')} />}
      </FormField>

      <FormField id="fac-capacity" label={t('facilities.capacity')}>
        {({ inputProps }) => (
          <input type="number" min={1} {...inputProps} {...form.register('capacity')} />
        )}
      </FormField>

      <FormField id="fac-rules" label={t('facilities.rules')}>
        {({ inputProps }) => <textarea rows={3} {...inputProps} {...form.register('rules')} />}
      </FormField>

      <FormField id="fac-status" label={t('facilities.status')}>
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('status')}>
            <option value="AVAILABLE">{t('facilities.available')}</option>
            <option value="MAINTENANCE">{t('facilities.maintenance')}</option>
            <option value="CLOSED">{t('facilities.closed')}</option>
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

  const deleteBlocked = isWriteUnconfirmed(remove.error)
  const deleteDetail = describeError(remove.error, 'facilities')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('facilities.catalogue')}
        actions={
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
        }
      />

      {notice && <Callout tone="notice">{notice}</Callout>}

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

      {list.isLoading && <Skeleton lines={4} />}
      {list.isError && (
        <Callout tone="danger" role="alert">
          {t('errors.unavailable')}
        </Callout>
      )}
      {list.data && (list.data.content?.length ?? 0) === 0 && (
        <EmptyState title={t('facilities.emptyFacilities')} />
      )}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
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
                  <td className="tabular">{f.capacity ?? '—'}</td>
                  <td>
                    <FacilityStatusChip status={f.status} />
                  </td>
                  <td>
                    <div className="row">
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
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination
        page={page}
        totalPages={list.data?.totalPages ?? 0}
        isFetching={list.isFetching}
        hideWhenSinglePage
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={editor?.mode === 'create' || editor?.mode === 'edit'}
        title={t(
          editor?.mode === 'edit' ? 'facilities.editFacility' : 'facilities.newFacility',
        )}
        pending={create.isPending || update.isPending}
        onClose={() => setEditor(null)}
      >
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
            key={editor.record.id}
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
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'delete'}
        title={t('facilities.deleteConfirm', {
          name: editor?.mode === 'delete' ? editor.record.name : '',
        })}
        tone="danger"
        confirmLabel={t('facilities.remove')}
        pending={remove.isPending}
        confirmDisabled={deleteBlocked}
        error={
          editor?.mode === 'delete' && remove.error ? (
            <Callout tone={deleteBlocked ? 'warning' : 'danger'} role="alert">
              {t(deleteBlocked ? 'errors.writeUnconfirmed' : deleteDetail.key, deleteDetail)}
            </Callout>
          ) : undefined
        }
        onCancel={() => setEditor(null)}
        onConfirm={() => {
          if (editor?.mode === 'delete' && editor.record.id) remove.mutate(editor.record.id)
        }}
      />
    </SurfaceCard>
  )
}
