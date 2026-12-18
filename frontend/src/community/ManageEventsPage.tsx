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
import { formatDateTime } from '../lib/dates'
import { EventPhaseChip, toDatetimeLocal } from './CommunityBadges'

type Schema = components['schemas']
type EventItem = Schema['EventResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: EventItem }

const api = browserSession.api
const eventSchema = z
  .object({
    title: z
      .string()
      .refine((v) => v.trim().length > 0 && v.trim().length <= 200, 'errors.required'),
    startDate: z.string().min(1, 'errors.required'),
    endDate: z.string().min(1, 'errors.required'),
    location: z.string().optional(),
    description: z.string().optional(),
  })
  .refine((vals) => new Date(vals.endDate).getTime() >= new Date(vals.startDate).getTime(), {
    path: ['endDate'],
    message: 'communityHub.dateOrderError',
  })

function EventEditor({
  record,
  pending,
  error,
  close,
  submit,
}: {
  record?: EventItem
  pending: boolean
  error: unknown
  close: () => void
  submit: (body: Schema['EventRequest']) => void
}) {
  const { t } = useTranslation()
  const form = useForm<z.infer<typeof eventSchema>>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: record?.title ?? '',
      startDate: toDatetimeLocal(record?.startDate),
      endDate: toDatetimeLocal(record?.endDate),
      location: record?.location ?? '',
      description: record?.description ?? '',
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'community')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (pending || blocked) return
        submit({
          title: values.title.trim(),
          startDate: new Date(values.startDate).toISOString(),
          endDate: new Date(values.endDate).toISOString(),
          location: values.location?.trim() || undefined,
          description: values.description?.trim() || undefined,
        })
      })}
    >
      {error ? (
        <Callout tone={blocked ? 'warning' : 'danger'} role="alert">
          {t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}
        </Callout>
      ) : null}

      <FormField
        id="ev-title"
        label={t('communityHub.title')}
        error={form.formState.errors.title ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('title')} />}
      </FormField>

      <FormField
        id="ev-start"
        label={t('communityHub.startDate')}
        error={form.formState.errors.startDate ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <input type="datetime-local" {...inputProps} {...form.register('startDate')} />
        )}
      </FormField>

      <FormField
        id="ev-end"
        label={t('communityHub.endDate')}
        error={
          form.formState.errors.endDate?.message
            ? t(form.formState.errors.endDate.message)
            : undefined
        }
      >
        {({ inputProps }) => (
          <input type="datetime-local" {...inputProps} {...form.register('endDate')} />
        )}
      </FormField>

      <FormField id="ev-location" label={t('communityHub.location')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('location')} />}
      </FormField>

      <FormField id="ev-description" label={t('communityHub.description')}>
        {({ inputProps }) => <textarea rows={3} {...inputProps} {...form.register('description')} />}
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

export function ManageEventsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queries = useQueryClient()
  const [page, setPage] = useState(0)
  const [editor, setEditor] = useState<Editor | null>(null)
  const [notice, setNotice] = useState('')

  const list = useQuery({
    queryKey: ['community', 'events-manage', page],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['CommunityPageEventResponse']>('/api/events', {
          params: { page, size: 20, scope: 'ALL' },
          signal,
        })
      ).data,
  })

  const create = useMutation({
    mutationFn: async (body: Schema['EventRequest']) =>
      (await api.post<EventItem>('/api/events', body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['community'] })
      setEditor(null)
      setNotice(t('communityHub.savedEvent'))
    },
  })
  const update = useMutation({
    mutationFn: async ({ id, body }: { id: string; body: Schema['EventRequest'] }) =>
      (await api.put<EventItem>(`/api/events/${id}`, body)).data,
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['community'] })
      setEditor(null)
      setNotice(t('communityHub.savedEvent'))
    },
  })
  const remove = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/events/${id}`)
    },
    onSuccess: async () => {
      await queries.invalidateQueries({ queryKey: ['community'] })
      setEditor(null)
      setNotice(t('communityHub.deletedEvent'))
    },
  })

  const deleteBlocked = isWriteUnconfirmed(remove.error)
  const deleteDetail = describeError(remove.error, 'community')

  return (
    <SurfaceCard>
      <PageHeader
        title={t('communityHub.manageEvents')}
        actions={
          <div className="row">
            <button
              type="button"
              className="secondary"
              onClick={() => navigate('/community/events')}
            >
              {t('communityHub.backToEvents')}
            </button>
            <button
              type="button"
              onClick={() => {
                create.reset()
                update.reset()
                remove.reset()
                setEditor({ mode: 'create' })
              }}
            >
              {t('communityHub.addEvent')}
            </button>
          </div>
        }
      />

      {notice && <Callout tone="notice">{notice}</Callout>}

      {list.isLoading && <Skeleton lines={4} />}
      {list.data && (list.data.content?.length ?? 0) === 0 && (
        <EmptyState title={t('communityHub.emptyEvents')} />
      )}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t('communityHub.title')}</th>
                <th>{t('communityHub.startDate')}</th>
                <th>{t('communityHub.endDate')}</th>
                <th>{t('facilities.status')}</th>
                <th>{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {list.data.content?.map((ev) => (
                <tr key={ev.id}>
                  <td>{ev.title}</td>
                  <td>{formatDateTime(ev.startDate)}</td>
                  <td>{formatDateTime(ev.endDate)}</td>
                  <td>
                    <EventPhaseChip phase={ev.phase} />
                  </td>
                  <td>
                    <div className="row">
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          update.reset()
                          setEditor({ mode: 'edit', record: ev })
                        }}
                      >
                        {t('edit')}
                      </button>
                      <button
                        type="button"
                        className="secondary"
                        disabled={remove.isPending}
                        onClick={() => {
                          remove.reset()
                          setEditor({ mode: 'delete', record: ev })
                        }}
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
          editor?.mode === 'edit' ? 'communityHub.editEvent' : 'communityHub.newEvent',
        )}
        pending={create.isPending || update.isPending}
        onClose={() => setEditor(null)}
      >
        {editor?.mode === 'create' && (
          <EventEditor
            pending={create.isPending}
            error={create.error}
            close={() => setEditor(null)}
            submit={(body) => create.mutate(body)}
          />
        )}
        {editor?.mode === 'edit' && (
          <EventEditor
            key={editor.record.id}
            record={editor.record}
            pending={update.isPending}
            error={update.error}
            close={() => setEditor(null)}
            submit={(body) => {
              if (editor.record.id) update.mutate({ id: editor.record.id, body })
            }}
          />
        )}
      </SlideOverDrawer>

      <ConfirmDialog
        open={editor?.mode === 'delete'}
        title={t('communityHub.deleteEventConfirm', {
          title: editor?.mode === 'delete' ? editor.record.title : '',
        })}
        tone="danger"
        confirmLabel={t('remove')}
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
