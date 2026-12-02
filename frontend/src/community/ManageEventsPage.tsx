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
import { EventPhaseChip, formatIso, toDatetimeLocal } from './CommunityBadges'

type Schema = components['schemas']
type EventItem = Schema['EventResponse']
type Editor = { mode: 'create' } | { mode: 'edit' | 'delete'; record: EventItem }

const api = browserSession.api
const eventSchema = z
  .object({
    title: z.string().refine((v) => v.trim().length > 0 && v.trim().length <= 200, 'errors.required'),
    startDate: z.string().min(1, 'errors.required'),
    endDate: z.string().min(1, 'errors.required'),
    location: z.string().optional(),
    description: z.string().optional(),
  })
  .refine(
    (vals) => new Date(vals.endDate).getTime() >= new Date(vals.startDate).getTime(),
    { path: ['endDate'], message: 'communityHub.dateOrderError' },
  )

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
  useEscapeDismiss(pending, close)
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
      <h2>{t(record ? 'communityHub.editEvent' : 'communityHub.newEvent')}</h2>
      {error ? (
        <div className="callout" data-tone={blocked ? 'warning' : 'danger'}>
          <p role="alert">{t(blocked ? 'errors.writeUnconfirmed' : detail.key, detail)}</p>
        </div>
      ) : null}

      <label>
        {t('communityHub.title')}
        <input aria-invalid={!!form.formState.errors.title} {...form.register('title')} />
      </label>
      <label>
        {t('communityHub.startDate')}
        <input type="datetime-local" aria-invalid={!!form.formState.errors.startDate} {...form.register('startDate')} />
      </label>
      <label>
        {t('communityHub.endDate')}
        <input type="datetime-local" aria-invalid={!!form.formState.errors.endDate} {...form.register('endDate')} />
      </label>
      {form.formState.errors.endDate?.message === 'communityHub.dateOrderError' && (
        <span className="error">{t('communityHub.dateOrderError')}</span>
      )}
      <label>
        {t('communityHub.location')}
        <input {...form.register('location')} />
      </label>
      <label>
        {t('communityHub.description')}
        <textarea {...form.register('description')} />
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
    mutationFn: async (body: Schema['EventRequest']) => (await api.post<EventItem>('/api/events', body)).data,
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

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('communityHub.manageEvents')}</h1>
        <div className="row">
          <button type="button" className="secondary" onClick={() => navigate('/community/events')}>
            {t('communityHub.backToEvents')}
          </button>
          <button
            type="button"
            onClick={() => {
              create.reset()
              setEditor({ mode: 'create' })
            }}
          >
            {t('communityHub.addEvent')}
          </button>
        </div>
      </div>

      {notice && <p role="status">{notice}</p>}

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
          record={editor.record}
          pending={update.isPending}
          error={update.error}
          close={() => setEditor(null)}
          submit={(body) => {
            if (editor.record.id) update.mutate({ id: editor.record.id, body })
          }}
        />
      )}

      {list.isLoading && <p role="status">{t('loading')}</p>}
      {list.data && (list.data.content?.length ?? 0) === 0 && <p>{t('communityHub.emptyEvents')}</p>}
      {list.data && (list.data.content?.length ?? 0) > 0 && (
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
                <td>{formatIso(ev.startDate)}</td>
                <td>{formatIso(ev.endDate)}</td>
                <td>
                  <EventPhaseChip phase={ev.phase} />
                </td>
                <td className="row">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => {
                      update.reset()
                      setEditor({ mode: 'edit', record: ev })
                    }}
                  >
                    {t('facilities.edit')}
                  </button>
                  <button
                    type="button"
                    className="secondary"
                    disabled={remove.isPending}
                    onClick={() => {
                      if (ev.id) remove.mutate(ev.id)
                    }}
                  >
                    {t('delete')}
                  </button>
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
