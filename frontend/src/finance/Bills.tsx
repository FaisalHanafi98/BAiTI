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
  EmptyState,
  FormField,
  MoneyInput,
  MoneyText,
  PageHeader,
  Pagination,
  Skeleton,
  SlideOverDrawer,
  SurfaceCard,
} from '../components/ui'
import { currentBillingMonth, defaultDueDate, formatDateTime } from '../lib/dates'
import { BillStatusChip } from './BillStatusChip'
import { downloadPaymentProof } from './money'

type Schema = components['schemas']
type Bill = Schema['BillResponse']
type Unit = Schema['UnitResponse']
type Resident = Schema['ResidentResponse']
type PaymentMethod = Schema['PaymentMethodResponse']
type Payment = Schema['PaymentResponse']
type Editor =
  | { mode: 'create' | 'bulk' }
  | { mode: 'cancel' | 'pay' | 'payments'; bill: Bill }

const api = browserSession.api
const amountRegex = /^\d{1,10}(\.\d{1,2})?$/

function createBillSchema(bulk: boolean) {
  return z
    .object({
      unitId: z.string().optional(),
      month: z.string().min(7, 'errors.required'),
      billType: z.string().optional(),
      description: z.string().optional(),
      amount: z
        .string()
        .refine((v) => amountRegex.test(v.trim()) && Number(v) > 0, 'finance.amountInvalid'),
      dueDate: z.string().min(10, 'errors.required'),
    })
    .superRefine((data, ctx) => {
      if (!bulk && !data.unitId?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['unitId'], message: 'errors.required' })
      }
    })
}

const cancelSchema = z.object({
  reason: z.string().refine((v) => v.trim().length > 0, 'errors.required'),
})

const paySchema = z.object({
  residentId: z.string().min(1, 'errors.required'),
  paymentMethodId: z.string().min(1, 'errors.required'),
  amountPaid: z
    .string()
    .refine((v) => amountRegex.test(v.trim()) && Number(v) > 0, 'finance.amountInvalid'),
  receiptNo: z.string().optional(),
})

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

async function fetchAllResidents(signal: AbortSignal) {
  const out: Resident[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PeoplePageResidentView']>('/api/residents', {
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

function BillForm({
  bulk,
  units,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  bulk: boolean
  units: Unit[]
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (body: Schema['CreateBillRequest'] | Schema['BulkBillRequest']) => void
}) {
  const { t } = useTranslation()
  const form = useForm({
    resolver: zodResolver(createBillSchema(bulk)),
    defaultValues: {
      unitId: '',
      month: currentBillingMonth(),
      billType: 'MAINTENANCE_FEE',
      description: '',
      amount: '',
      dueDate: defaultDueDate(),
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'finance')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (pending || blocked) return
        const billingMonth = `${values.month.slice(0, 7)}-01`
        const common = {
          billingMonth,
          billType: values.billType?.trim() || 'MAINTENANCE_FEE',
          description: values.description?.trim() || undefined,
          amount: Number(values.amount.trim()),
          dueDate: values.dueDate,
        }
        submit(bulk ? common : { unitId: values.unitId ?? '', ...common })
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

      {!bulk && (
        <FormField
          id="bill-unit"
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
      )}

      <FormField id="bill-month" label={t('finance.billingMonth')}>
        {({ inputProps }) => <input type="month" {...inputProps} {...form.register('month')} />}
      </FormField>

      <FormField id="bill-type" label={t('type')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('billType')} />}
      </FormField>

      <FormField
        id="bill-amount"
        label={t('finance.amount')}
        error={form.formState.errors.amount ? t('finance.amountInvalid') : undefined}
      >
        {({ inputProps }) => <MoneyInput {...inputProps} {...form.register('amount')} />}
      </FormField>

      <FormField id="bill-due" label={t('finance.dueDate')}>
        {({ inputProps }) => <input type="date" {...inputProps} {...form.register('dueDate')} />}
      </FormField>

      <FormField id="bill-description" label={t('description')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('description')} />}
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

function CancelBillForm({
  pending,
  error,
  reload,
  close,
  submit,
}: {
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (reason: string) => void
}) {
  const { t } = useTranslation()
  const form = useForm({ resolver: zodResolver(cancelSchema), defaultValues: { reason: '' } })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'finance')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (!pending && !blocked) submit(values.reason)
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
        id="bill-cancel-reason"
        label={t('finance.cancelReason')}
        error={form.formState.errors.reason ? t('errors.required') : undefined}
      >
        {({ inputProps }) => <input {...inputProps} {...form.register('reason')} />}
      </FormField>

      <div className="row">
        <button type="button" className="secondary" disabled={pending} onClick={close}>
          {t('cancel')}
        </button>
        <button className="danger" disabled={pending || blocked}>
          {t(pending ? 'saving' : 'finance.confirmCancel')}
        </button>
      </div>
    </form>
  )
}

function PaymentForm({
  bill,
  residents,
  methods,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  bill: Bill
  residents: Resident[]
  methods: PaymentMethod[]
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (payload: { request: Schema['CreatePaymentRequest']; proof?: File }) => void
}) {
  const { t } = useTranslation()
  const [proof, setProof] = useState<File>()
  const unitResidents = residents.filter(
    (r) => r.unitId === bill.unitId && r.status === 'ACTIVE',
  )
  const form = useForm({
    resolver: zodResolver(paySchema),
    defaultValues: {
      residentId: unitResidents.length === 1 ? (unitResidents[0].id ?? '') : '',
      paymentMethodId: '',
      amountPaid: bill.outstandingBalance ?? '',
      receiptNo: '',
    },
  })
  const blocked = isWriteUnconfirmed(error)
  const detail = describeError(error, 'finance')
  return (
    <form
      className="editor"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        if (pending || blocked) return
        submit({
          request: {
            residentId: values.residentId,
            paymentMethodId: values.paymentMethodId,
            amountPaid: Number(values.amountPaid.trim()),
            receiptNo: values.receiptNo?.trim() || undefined,
          },
          proof,
        })
      })}
    >
      <p>
        {t('finance.outstanding')}: <MoneyText value={bill.outstandingBalance} />
      </p>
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
        id="pay-resident"
        label={t('finance.resident')}
        error={form.formState.errors.residentId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('residentId')}>
            <option value="">{t('finance.selectResident')}</option>
            {unitResidents.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id="pay-method"
        label={t('finance.paymentMethod')}
        error={form.formState.errors.paymentMethodId ? t('errors.required') : undefined}
      >
        {({ inputProps }) => (
          <select {...inputProps} {...form.register('paymentMethodId')}>
            <option value="">{t('finance.selectMethod')}</option>
            {methods.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField
        id="pay-amount"
        label={t('finance.amountPaid')}
        error={form.formState.errors.amountPaid ? t('finance.amountInvalid') : undefined}
      >
        {({ inputProps }) => <MoneyInput {...inputProps} {...form.register('amountPaid')} />}
      </FormField>

      <FormField id="pay-receipt" label={t('finance.receiptNo')}>
        {({ inputProps }) => <input {...inputProps} {...form.register('receiptNo')} />}
      </FormField>

      <FormField id="pay-proof" label={t('finance.proofUpload')}>
        {({ inputProps }) => (
          <input
            {...inputProps}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            onChange={(event) => setProof(event.target.files?.[0])}
          />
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

export function BillPaymentsPanel({
  billId,
  onClose,
}: {
  billId: string
  onClose: () => void
}) {
  const { t } = useTranslation()
  const payments = useQuery({
    queryKey: ['finance', 'bill-payments', billId],
    queryFn: async ({ signal }) =>
      (await api.get<Payment[]>(`/api/bills/${billId}/payments`, { signal })).data,
  })
  return (
    <section aria-label={t('finance.payments')}>
      {payments.isPending && <Skeleton lines={3} />}
      {payments.data &&
        (payments.data.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {(
                    [
                      'finance.resident',
                      'finance.paymentMethod',
                      'finance.amountPaid',
                      'finance.receiptNo',
                      'actions',
                    ] as const
                  ).map((k) => (
                    <th scope="col" key={k}>
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments.data.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div>{p.residentName}</div>
                      {p.paidAt && <div className="trail-meta">{formatDateTime(p.paidAt)}</div>}
                    </td>
                    <td>{p.paymentMethodName}</td>
                    <td className="money">
                      <MoneyText value={p.amountPaid} />
                    </td>
                    <td className="mono">{p.receiptNo ?? ''}</td>
                    <td>
                      {p.hasProof && p.id && (
                        <button
                          type="button"
                          className="secondary"
                          onClick={() => void downloadPaymentProof(p.id!)}
                        >
                          {t('finance.downloadProof')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState title={t('finance.paymentsEmpty')} />
        ))}
      <div className="row" style={{ marginTop: '0.75rem' }}>
        <button type="button" className="secondary" onClick={onClose}>
          {t('close')}
        </button>
      </div>
    </section>
  )
}

export function Bills() {
  const { t } = useTranslation()
  const queries = useQueryClient()
  const trigger = useRef<HTMLButtonElement | null>(null)
  const [page, setPage] = useState(0)
  const [unitId, setUnitId] = useState('')
  const [status, setStatus] = useState('')
  const [search, setSearch] = useState('')
  const [editor, setEditor] = useState<Editor>()
  const [notice, setNotice] = useState('')
  const canManage = browserSession.can('BILL_MANAGE')
  const canRecord = browserSession.can('PAYMENT_RECORD')
  const canReadUnits = browserSession.can('UNIT_READ_ALL')
  const canReadResidents = browserSession.can('RESIDENT_READ_ALL') || canRecord

  const bills = useQuery({
    queryKey: ['finance', 'bills', page, unitId, status],
    queryFn: async ({ signal }) =>
      (
        await api.get<Schema['FinancePageBillResponse']>('/api/bills', {
          params: { page, size: 20, unitId: unitId || undefined, status: status || undefined },
          signal,
        })
      ).data,
  })
  const units = useQuery({
    queryKey: ['property', 'unit-options'],
    enabled: canReadUnits,
    queryFn: ({ signal }) => fetchAllUnits(signal),
  })
  const residents = useQuery({
    queryKey: ['people', 'resident-options'],
    enabled: canReadResidents,
    queryFn: ({ signal }) => fetchAllResidents(signal),
  })
  const methods = useQuery({
    queryKey: ['finance', 'payment-methods', 'active'],
    enabled: canRecord,
    queryFn: async ({ signal }) =>
      (await api.get<PaymentMethod[]>('/api/payment-methods', { signal })).data,
  })

  function edit(next?: Editor, button?: HTMLButtonElement) {
    if (button) trigger.current = button
    action.reset()
    setEditor(next)
    setNotice('')
    if (!next && trigger.current?.isConnected) trigger.current.focus()
  }

  const action = useMutation({
    mutationFn: async (
      payload?:
        | Schema['CreateBillRequest']
        | Schema['BulkBillRequest']
        | string
        | { request: Schema['CreatePaymentRequest']; proof?: File },
    ) => {
      if (editor?.mode === 'create') {
        await api.post('/api/bills', payload)
      } else if (editor?.mode === 'bulk') {
        await api.post('/api/bills/bulk', payload)
      } else if (editor?.mode === 'cancel' && editor.bill.id) {
        await api.post(`/api/bills/${editor.bill.id}/cancel`, { reason: payload })
      } else if (
        editor?.mode === 'pay' &&
        editor.bill.id &&
        payload &&
        typeof payload === 'object' &&
        'request' in payload
      ) {
        const formData = new FormData()
        formData.append(
          'payment',
          new Blob([JSON.stringify(payload.request)], { type: 'application/json' }),
        )
        if (payload.proof) formData.append('proof', payload.proof)
        await api.post(`/api/bills/${editor.bill.id}/payments`, formData)
      }
    },
    onSuccess: async () => {
      const mode = editor?.mode
      edit()
      setNotice(
        mode === 'cancel'
          ? 'finance.billCancelled'
          : mode === 'pay'
            ? 'finance.paymentSaved'
            : 'finance.billSaved',
      )
      await queries.invalidateQueries({ queryKey: ['finance'] })
    },
  })

  async function reload() {
    await bills.refetch({ throwOnError: true })
    action.reset()
  }

  const rawList = bills.data?.content ?? []
  const term = search.trim().toLowerCase()
  const filteredBills = term
    ? rawList.filter((b) =>
        `${b.blockName ?? ''} — ${b.unitNo ?? ''} ${b.billType ?? ''} ${b.billingMonth ?? ''}`
          .toLowerCase()
          .includes(term),
      )
    : rawList

  const drawerTitle =
    editor?.mode === 'bulk'
      ? t('finance.bulkIssue')
      : editor?.mode === 'create'
        ? t('finance.newBill')
        : editor?.mode === 'cancel'
          ? t('finance.cancelBillFor', { unit: `${editor.bill.blockName} — ${editor.bill.unitNo}` })
          : editor?.mode === 'pay'
            ? t('finance.recordPaymentFor', {
                unit: `${editor.bill.blockName} — ${editor.bill.unitNo}`,
              })
            : editor?.mode === 'payments'
              ? t('finance.payments')
              : ''

  return (
    <SurfaceCard>
      <PageHeader
        title={t('finance.bills')}
        actions={
          canManage ? (
            <div className="row">
              <button
                type="button"
                disabled={action.isPending}
                onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}
              >
                {t('finance.newBill')}
              </button>
              <button
                type="button"
                className="secondary"
                disabled={action.isPending}
                onClick={(event) => edit({ mode: 'bulk' }, event.currentTarget)}
              >
                {t('finance.bulkIssue')}
              </button>
            </div>
          ) : undefined
        }
      />

      {notice && <Callout tone="notice">{t(notice)}</Callout>}

      <div className="row filters">
        <FormField id="bills-search" label={t('finance.searchBills')}>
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
            <option value="UNPAID">{t('finance.unpaid')}</option>
            <option value="PAID">{t('finance.paid')}</option>
            <option value="OVERDUE">{t('finance.overdue')}</option>
            <option value="CANCELLED">{t('finance.cancelled')}</option>
          </select>
        </label>
      </div>

      {bills.isPending && <Skeleton lines={5} />}
      {bills.isError && (
        <Callout tone="danger" role="alert">
          <div className="row">
            <span>{t(describeError(bills.error, 'finance').key)}</span>
            <button type="button" className="secondary" onClick={() => void bills.refetch()}>
              {t('retry')}
            </button>
          </div>
        </Callout>
      )}

      {bills.data &&
        (rawList.length === 0 ? (
          <EmptyState title={t('finance.billsEmpty')} />
        ) : filteredBills.length === 0 ? (
          <EmptyState title={t('noData')} />
        ) : (
          <div className="table-wrap">
            <table aria-label={t('finance.bills')}>
              <thead>
                <tr>
                  {(
                    [
                      'unitNo',
                      'finance.billingMonth',
                      'type',
                      'finance.amount',
                      'finance.outstanding',
                      'people.status',
                      'actions',
                    ] as const
                  ).map((k) => (
                    <th scope="col" key={k}>
                      {t(k)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((bill) => (
                  <tr key={bill.id}>
                    <td>
                      {bill.blockName} — {bill.unitNo}
                    </td>
                    <td className="mono">{bill.billingMonth?.slice(0, 7)}</td>
                    <td>{bill.billType}</td>
                    <td className="money">
                      <MoneyText value={bill.amount} />
                    </td>
                    <td className="money">
                      <MoneyText value={bill.outstandingBalance} />
                    </td>
                    <td>
                      <BillStatusChip status={bill.status} />
                    </td>
                    <td>
                      <div className="row">
                        <button
                          type="button"
                          className="secondary"
                          onClick={(event) =>
                            edit({ mode: 'payments', bill }, event.currentTarget)
                          }
                        >
                          {t('finance.viewPayments')}
                        </button>
                        {canRecord && (bill.status === 'UNPAID' || bill.status === 'OVERDUE') && (
                          <button
                            type="button"
                            className="secondary"
                            aria-label={t('finance.recordPaymentFor', {
                              unit: `${bill.blockName} — ${bill.unitNo}`,
                            })}
                            onClick={(event) => edit({ mode: 'pay', bill }, event.currentTarget)}
                          >
                            {t('finance.recordPayment')}
                          </button>
                        )}
                        {canManage && bill.status === 'UNPAID' && (
                          <button
                            type="button"
                            className="secondary"
                            aria-label={t('finance.cancelBillFor', {
                              unit: `${bill.blockName} — ${bill.unitNo}`,
                            })}
                            onClick={(event) =>
                              edit({ mode: 'cancel', bill }, event.currentTarget)
                            }
                          >
                            {t('finance.cancelBill')}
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
        totalPages={bills.data?.totalPages ?? 0}
        isFetching={bills.isFetching || action.isPending}
        onPageChange={setPage}
      />

      <SlideOverDrawer
        open={!!editor}
        title={drawerTitle}
        pending={action.isPending}
        onClose={() => edit()}
      >
        {(editor?.mode === 'create' || editor?.mode === 'bulk') && (
          <BillForm
            key={editor.mode}
            bulk={editor.mode === 'bulk'}
            units={units.data ?? []}
            pending={action.isPending}
            error={action.error}
            reload={reload}
            close={() => edit()}
            submit={(body) => action.mutate(body)}
          />
        )}
        {editor?.mode === 'cancel' && (
          <CancelBillForm
            key={editor.bill.id}
            pending={action.isPending}
            error={action.error}
            reload={reload}
            close={() => edit()}
            submit={(reason) => action.mutate(reason)}
          />
        )}
        {editor?.mode === 'pay' && (
          <PaymentForm
            key={editor.bill.id}
            bill={editor.bill}
            residents={residents.data ?? []}
            methods={methods.data ?? []}
            pending={action.isPending}
            error={action.error}
            reload={reload}
            close={() => edit()}
            submit={(payload) => action.mutate(payload)}
          />
        )}
        {editor?.mode === 'payments' && editor.bill.id && (
          <BillPaymentsPanel billId={editor.bill.id} onClose={() => edit()} />
        )}
      </SlideOverDrawer>
    </SurfaceCard>
  )
}
