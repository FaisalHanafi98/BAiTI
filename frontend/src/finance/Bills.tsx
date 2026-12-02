import { useRef, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import type { components } from '../api/types.gen'
import { describeError, isWriteUnconfirmed } from '../api/errors'
import { browserSession } from '../auth/browser'
import { useEscapeDismiss } from '../property/Editors'
import { BillStatusChip } from './BillStatusChip'
import { downloadPaymentProof, formatMoney } from './money'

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
      amount: z.string().refine((v) => amountRegex.test(v.trim()) && Number(v) > 0, 'finance.amountInvalid'),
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
  amountPaid: z.string().refine((v) => amountRegex.test(v.trim()) && Number(v) > 0, 'finance.amountInvalid'),
  receiptNo: z.string().optional(),
})

async function fetchAllUnits(signal: AbortSignal) {
  const out: Unit[] = []
  let page = 0
  let total = 1
  while (page < total) {
    const { data } = await api.get<Schema['PropertyPageUnitView']>('/api/units', { params: { page, size: 100 }, signal })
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
    const { data } = await api.get<Schema['PeoplePageResidentView']>('/api/residents', { params: { page, size: 100 }, signal })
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
  useEscapeDismiss(pending, close)
  const form = useForm({
    resolver: zodResolver(createBillSchema(bulk)),
    defaultValues: {
      unitId: '',
      month: '2026-11',
      billType: 'MAINTENANCE_FEE',
      description: '',
      amount: '',
      dueDate: '2026-11-15',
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
      <h2>{t(bulk ? 'finance.bulkIssue' : 'finance.newBill')}</h2>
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
      {!bulk && (
        <>
          <label>
            {t('people.unitLabel')}
            <select
              aria-invalid={!!form.formState.errors.unitId}
              aria-describedby={form.formState.errors.unitId ? 'bill-unit-err' : undefined}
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
            <span className="error" id="bill-unit-err">
              {t('errors.required')}
            </span>
          )}
        </>
      )}
      <label>
        {t('finance.billingMonth')}
        <input type="month" {...form.register('month')} />
      </label>
      <label>
        {t('type')}
        <input {...form.register('billType')} />
      </label>
      <label>
        {t('finance.amount')}
        <input
          aria-invalid={!!form.formState.errors.amount}
          aria-describedby={form.formState.errors.amount ? 'bill-amt-err' : undefined}
          {...form.register('amount')}
        />
      </label>
      {form.formState.errors.amount && (
        <span className="error" id="bill-amt-err">
          {t('finance.amountInvalid')}
        </span>
      )}
      <label>
        {t('finance.dueDate')}
        <input type="date" {...form.register('dueDate')} />
      </label>
      <label>
        {t('description')}
        <input {...form.register('description')} />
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

function CancelBillForm({
  bill,
  pending,
  error,
  reload,
  close,
  submit,
}: {
  bill: Bill
  pending: boolean
  error: unknown
  reload: () => Promise<unknown>
  close: () => void
  submit: (reason: string) => void
}) {
  const { t } = useTranslation()
  useEscapeDismiss(pending, close)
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
      <h2>{t('finance.cancelBillFor', { unit: `${bill.blockName} — ${bill.unitNo}` })}</h2>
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
        {t('finance.cancelReason')}
        <input
          aria-invalid={!!form.formState.errors.reason}
          aria-describedby={form.formState.errors.reason ? 'cancel-reason-err' : undefined}
          {...form.register('reason')}
        />
      </label>
      {form.formState.errors.reason && (
        <span className="error" id="cancel-reason-err">
          {t('errors.required')}
        </span>
      )}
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
  useEscapeDismiss(pending, close)
  const [proof, setProof] = useState<File>()
  const unitResidents = residents.filter((r) => r.unitId === bill.unitId && r.status === 'ACTIVE')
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
      <h2>{t('finance.recordPaymentFor', { unit: `${bill.blockName} — ${bill.unitNo}` })}</h2>
      <p>
        {t('finance.outstanding')}: <strong className="money">{formatMoney(bill.outstandingBalance)}</strong>
      </p>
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
        {t('finance.resident')}
        <select
          aria-invalid={!!form.formState.errors.residentId}
          aria-describedby={form.formState.errors.residentId ? 'pay-res-err' : undefined}
          {...form.register('residentId')}
        >
          <option value="">{t('finance.selectResident')}</option>
          {unitResidents.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </label>
      {form.formState.errors.residentId && (
        <span className="error" id="pay-res-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('finance.paymentMethod')}
        <select
          aria-invalid={!!form.formState.errors.paymentMethodId}
          aria-describedby={form.formState.errors.paymentMethodId ? 'pay-pm-err' : undefined}
          {...form.register('paymentMethodId')}
        >
          <option value="">{t('finance.selectMethod')}</option>
          {methods.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </label>
      {form.formState.errors.paymentMethodId && (
        <span className="error" id="pay-pm-err">
          {t('errors.required')}
        </span>
      )}
      <label>
        {t('finance.amountPaid')}
        <input
          aria-invalid={!!form.formState.errors.amountPaid}
          aria-describedby={form.formState.errors.amountPaid ? 'pay-amt-err' : undefined}
          {...form.register('amountPaid')}
        />
      </label>
      {form.formState.errors.amountPaid && (
        <span className="error" id="pay-amt-err">
          {t('finance.amountInvalid')}
        </span>
      )}
      <label>
        {t('finance.receiptNo')}
        <input {...form.register('receiptNo')} />
      </label>
      <label>
        {t('finance.proofUpload')}
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(event) => setProof(event.target.files?.[0])}
        />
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

export function BillPaymentsPanel({ billId, onClose }: { billId: string; onClose: () => void }) {
  const { t } = useTranslation()
  useEscapeDismiss(false, onClose)
  const payments = useQuery({
    queryKey: ['finance', 'bill-payments', billId],
    queryFn: async ({ signal }) => (await api.get<Payment[]>(`/api/bills/${billId}/payments`, { signal })).data,
  })
  return (
    <section className="editor" aria-label={t('finance.payments')}>
      <div className="row between">
        <h3>{t('finance.payments')}</h3>
        <button type="button" className="secondary" onClick={onClose}>
          {t('cancel')}
        </button>
      </div>
      {payments.isPending && <p role="status">{t('loading')}</p>}
      {payments.data &&
        (payments.data.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {(['finance.resident', 'finance.paymentMethod', 'finance.amountPaid', 'finance.receiptNo', 'actions'] as const).map(
                    (k) => (
                      <th scope="col" key={k}>
                        {t(k)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {payments.data.map((p) => (
                  <tr key={p.id}>
                    <td>{p.residentName}</td>
                    <td>{p.paymentMethodName}</td>
                    <td className="money">{formatMoney(p.amountPaid)}</td>
                    <td>{p.receiptNo ?? ''}</td>
                    <td>
                      {p.hasProof && p.id && (
                        <button className="secondary" onClick={() => void downloadPaymentProof(p.id!)}>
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
          <p>{t('finance.paymentsEmpty')}</p>
        ))}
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
  const units = useQuery({ queryKey: ['property', 'unit-options'], enabled: canReadUnits, queryFn: ({ signal }) => fetchAllUnits(signal) })
  const residents = useQuery({ queryKey: ['people', 'resident-options'], enabled: canReadResidents, queryFn: ({ signal }) => fetchAllResidents(signal) })
  const methods = useQuery({
    queryKey: ['finance', 'payment-methods', 'active'],
    enabled: canRecord,
    queryFn: async ({ signal }) => (await api.get<PaymentMethod[]>('/api/payment-methods', { signal })).data,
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
      } else if (editor?.mode === 'pay' && editor.bill.id && payload && typeof payload === 'object' && 'request' in payload) {
        const formData = new FormData()
        formData.append('payment', new Blob([JSON.stringify(payload.request)], { type: 'application/json' }))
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

  return (
    <section className="card">
      <div className="row between">
        <h1>{t('finance.bills')}</h1>
        {canManage && (
          <div className="row">
            <button disabled={action.isPending} onClick={(event) => edit({ mode: 'create' }, event.currentTarget)}>
              {t('finance.newBill')}
            </button>
            <button className="secondary" disabled={action.isPending} onClick={(event) => edit({ mode: 'bulk' }, event.currentTarget)}>
              {t('finance.bulkIssue')}
            </button>
          </div>
        )}
      </div>
      {notice && (
        <p className="callout" data-tone="notice" role="status">
          {t(notice)}
        </p>
      )}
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
            <option value="UNPAID">{t('finance.unpaid')}</option>
            <option value="PAID">{t('finance.paid')}</option>
            <option value="OVERDUE">{t('finance.overdue')}</option>
            <option value="CANCELLED">{t('finance.cancelled')}</option>
          </select>
        </label>
      </div>
      {(editor?.mode === 'create' || editor?.mode === 'bulk') && (
        <BillForm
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
          bill={editor.bill}
          pending={action.isPending}
          error={action.error}
          reload={reload}
          close={() => edit()}
          submit={(reason) => action.mutate(reason)}
        />
      )}
      {editor?.mode === 'pay' && (
        <PaymentForm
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
      {bills.isPending && <p role="status">{t('loading')}</p>}
      {bills.isError && (
        <div className="callout" data-tone="danger">
          <p role="alert">{t(describeError(bills.error, 'finance').key)}</p>
          <button className="secondary" onClick={() => void bills.refetch()}>
            {t('retry')}
          </button>
        </div>
      )}
      {bills.data &&
        (bills.data.content?.length ? (
          <div className="table-wrap">
            <table aria-label={t('finance.bills')}>
              <thead>
                <tr>
                  {(['unitNo', 'finance.billingMonth', 'type', 'finance.amount', 'finance.outstanding', 'people.status', 'actions'] as const).map(
                    (k) => (
                      <th scope="col" key={k}>
                        {t(k)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {bills.data.content.map((bill) => (
                  <tr key={bill.id}>
                    <td>
                      {bill.blockName} — {bill.unitNo}
                    </td>
                    <td>{bill.billingMonth?.slice(0, 7)}</td>
                    <td>{bill.billType}</td>
                    <td className="money">{formatMoney(bill.amount)}</td>
                    <td className="money">{formatMoney(bill.outstandingBalance)}</td>
                    <td>
                      <BillStatusChip status={bill.status} />
                    </td>
                    <td>
                      <div className="row">
                        <button className="secondary" onClick={(event) => edit({ mode: 'payments', bill }, event.currentTarget)}>
                          {t('finance.viewPayments')}
                        </button>
                        {canRecord && (bill.status === 'UNPAID' || bill.status === 'OVERDUE') && (
                          <button
                            className="secondary"
                            aria-label={t('finance.recordPaymentFor', { unit: `${bill.blockName} — ${bill.unitNo}` })}
                            onClick={(event) => edit({ mode: 'pay', bill }, event.currentTarget)}
                          >
                            {t('finance.recordPayment')}
                          </button>
                        )}
                        {canManage && bill.status === 'UNPAID' && (
                          <button
                            className="secondary"
                            aria-label={t('finance.cancelBillFor', { unit: `${bill.blockName} — ${bill.unitNo}` })}
                            onClick={(event) => edit({ mode: 'cancel', bill }, event.currentTarget)}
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
        ) : (
          <p>{t('finance.billsEmpty')}</p>
        ))}
      <div className="row">
        <button className="secondary" disabled={page === 0 || bills.isFetching || action.isPending} onClick={() => setPage(page - 1)}>
          {t('previous')}
        </button>
        <span>{t('page', { current: page + 1, total: Math.max(1, bills.data?.totalPages ?? 0) })}</span>
        <button
          className="secondary"
          disabled={bills.isFetching || action.isPending || page + 1 >= (bills.data?.totalPages ?? 0)}
          onClick={() => setPage(page + 1)}
        >
          {t('next')}
        </button>
      </div>
    </section>
  )
}
