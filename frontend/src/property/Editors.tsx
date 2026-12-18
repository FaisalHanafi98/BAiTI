import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import type { components } from '../api/types.gen'
import { Callout, FormField } from '../components/ui'

type Schema = components['schemas']
type Editor<T> = {
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (data: T) => void
}
const required = z.string().refine((value) => value.trim().length > 0, 'errors.required')
const blockSchema = z.object({ name: required, description: z.string() })
const unitSchema = z.object({
  unitNo: required,
  blockId: required,
  type: z.string(),
  floorNo: z.string(),
  status: z.enum(['VACANT', 'OCCUPIED']),
})

export function useEscapeDismiss(pending: boolean, close: () => void) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && !pending) {
        event.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pending, close])
}

function EditorActions({
  pending,
  blocked,
  close,
}: {
  pending: boolean
  blocked: boolean
  close: () => void
}) {
  const { t } = useTranslation()
  return (
    <div className="row">
      <button className="secondary" type="button" disabled={pending} onClick={close}>
        {t('cancel')}
      </button>
      <button disabled={pending || blocked}>{t(pending ? 'saving' : 'save')}</button>
    </div>
  )
}

export function WriteError({
  error,
  reload,
}: {
  error: unknown
  reload: () => Promise<unknown>
}) {
  const { t } = useTranslation()
  const [reloading, setReloading] = useState(false)
  const [reloadFailed, setReloadFailed] = useState(false)
  if (!error) return null
  if (!isWriteUnconfirmed(error)) {
    const detail = describeError(error, 'property')
    return (
      <Callout tone="danger" role="alert">
        {t(detail.key, detail)}
      </Callout>
    )
  }
  return (
    <Callout tone="warning" role="alert">
      <p>{t('errors.writeUnconfirmed')}</p>
      {reloadFailed && <p className="error">{t('errors.reloadFailed')}</p>}
      <div>
        <button
          type="button"
          className="secondary"
          disabled={reloading}
          onClick={async () => {
            setReloading(true)
            setReloadFailed(false)
            try {
              await reload()
            } catch {
              setReloadFailed(true)
            } finally {
              setReloading(false)
            }
          }}
        >
          {t(reloading ? 'loadingProperty' : 'refreshView')}
        </button>
      </div>
    </Callout>
  )
}

export function BlockEditor({
  record,
  pending,
  error,
  reload,
  close,
  submit,
}: Editor<Schema['CreateBlockRequest']> & { record?: Schema['BlockResponse'] }) {
  const { t } = useTranslation()
  const form = useForm({
    resolver: zodResolver(blockSchema),
    defaultValues: { name: record?.name ?? '', description: record?.description ?? '' },
  })
  const invalid = form.formState.errors.name?.message
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !isWriteUnconfirmed(error)) submit(values)
      })}
    >
      <WriteError error={error} reload={reload} />
      <FormField id="block-name" label={t('name')} error={invalid ? t(invalid) : undefined}>
        {({ inputProps }) => <input {...inputProps} {...form.register('name')} />}
      </FormField>
      <FormField id="block-description" label={t('description')}>
        {({ inputProps }) => <textarea rows={3} {...inputProps} {...form.register('description')} />}
      </FormField>
      <EditorActions pending={pending} blocked={isWriteUnconfirmed(error)} close={close} />
    </form>
  )
}

export function UnitEditor({
  record,
  blocks,
  pending,
  error,
  reload,
  close,
  submit,
}: Editor<Schema['UpdateUnitRequest']> & {
  record?: Schema['UnitResponse']
  blocks: Schema['BlockResponse'][]
}) {
  const { t } = useTranslation()
  const form = useForm({
    resolver: zodResolver(unitSchema),
    defaultValues: {
      unitNo: record?.unitNo ?? '',
      blockId: record?.blockId ?? '',
      status: record?.status ?? 'VACANT',
      type: record?.type ?? '',
      floorNo: record?.floorNo ?? '',
    },
  })
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !isWriteUnconfirmed(error)) submit(values)
      })}
    >
      <WriteError error={error} reload={reload} />
      <FormField
        id="unit-block"
        label={t('block')}
        error={form.formState.errors.blockId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('blockId')}>
            <option value="">{t('selectBlock')}</option>
            {blocks.map((block) => (
              <option key={block.id} value={block.id}>
                {block.name}
              </option>
            ))}
          </select>
        )}
      </FormField>
      <FormField
        id="unit-number"
        label={t('unitNo')}
        error={form.formState.errors.unitNo ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('unitNo')} />}
      </FormField>
      <FormField id="unit-type" label={t('type')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('type')} />}
      </FormField>
      <FormField id="unit-floor" label={t('floorNo')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('floorNo')} />}
      </FormField>
      <FormField id="unit-occupancy" label={t('occupancy')}>
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('status')}>
            <option value="VACANT">{t('vacant')}</option>
            <option value="OCCUPIED">{t('occupied')}</option>
          </select>
        )}
      </FormField>
      <EditorActions pending={pending} blocked={isWriteUnconfirmed(error)} close={close} />
    </form>
  )
}
