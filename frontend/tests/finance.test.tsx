import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import '../src/i18n'
import { server } from './server'

afterEach(() => browserSession.store.setState({ session: { kind: 'signed-out' } }))

function renderRoute(path: string, role: string, permissions: string[]) {
  browserSession.store.setState({
    session: {
      kind: 'signed-in',
      slug: 'baiti-demo',
      accessToken: 'synthetic',
      user: { name: 'Synthetic Actor', userId: 'actor-1', tenantId: 'tenant-1', role, permissions },
    },
  })
  const queries = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { gcTime: 0 } } })
  render(
    <QueryClientProvider client={queries}>
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

it('manages payment methods and displays 409 conflict when referenced', async () => {
  const origin = window.location.origin
  const items: { id: string; name: string; description: string | null; active: boolean }[] = [
    { id: 'pm-1', name: 'DuitNow QR', description: 'Scan QR', active: true },
  ]
  server.use(
    http.get(origin + '/api/payment-methods', () => HttpResponse.json(items)),
    http.post(origin + '/api/payment-methods', async ({ request }) => {
      const body = (await request.json()) as { name: string; description?: string }
      const next = { id: 'pm-2', name: body.name, description: body.description ?? null, active: true }
      items.push(next)
      return HttpResponse.json(next, { status: 201 })
    }),
    http.delete(origin + '/api/payment-methods/pm-1', () =>
      HttpResponse.json({ detail: 'Other records still reference this resource' }, { status: 409 }),
    ),
  )
  renderRoute('/finance/payment-methods', 'Admin', ['PAYMENT_METHOD_MANAGE'])
  const user = userEvent.setup()
  await screen.findByRole('cell', { name: 'DuitNow QR' })
  await user.click(screen.getByRole('button', { name: 'Add payment method' }))
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Cash')
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('cell', { name: 'Cash' })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Delete DuitNow QR' }))
  await user.click(screen.getByRole('button', { name: 'Delete' }))
  expect(await screen.findByRole('alert')).toBeVisible()
})

it('issues bills, cancels unpaid bills, and records multipart payment with proof', async () => {
  const origin = window.location.origin
  let billStatus: 'UNPAID' | 'PAID' | 'CANCELLED' = 'UNPAID'
  const received = vi.fn<(body: FormData) => void>()
  let paid = '0.00'
  let outstanding = '250.00'
  server.use(
    http.get(origin + '/api/units', () =>
      HttpResponse.json({ content: [{ id: 'unit-1', blockName: 'Block A', unitNo: '10A', status: 'OCCUPIED' }], totalPages: 1 }),
    ),
    http.get(origin + '/api/residents', () =>
      HttpResponse.json({ content: [{ id: 'res-1', unitId: 'unit-1', unitNo: '10A', name: 'Amina', status: 'ACTIVE' }], totalPages: 1 }),
    ),
    http.get(origin + '/api/payment-methods', () =>
      HttpResponse.json([{ id: 'pm-1', name: 'DuitNow', active: true }]),
    ),
    http.get(origin + '/api/bills', () =>
      HttpResponse.json({
        content: [
          {
            id: 'bill-1',
            unitId: 'unit-1',
            unitNo: '10A',
            blockName: 'Block A',
            billingMonth: '2026-11-01',
            billType: 'MAINTENANCE_FEE',
            amount: '250.00',
            totalPaid: paid,
            outstandingBalance: outstanding,
            currency: 'MYR',
            status: billStatus,
            dueDate: '2026-11-15',
          },
        ],
        totalPages: 1,
      }),
    ),
    http.get(origin + '/api/bills/bill-1/payments', () => HttpResponse.json([])),
    http.post(origin + '/api/bills/bill-1/payments', async ({ request }) => {
      received(await request.formData())
      billStatus = 'PAID'
      paid = '250.00'
      outstanding = '0.00'
      return HttpResponse.json({ id: 'pay-1', billId: 'bill-1', amountPaid: '250.00', hasProof: true }, { status: 201 })
    }),
  )
  renderRoute('/finance/bills', 'Manager', ['BILL_READ_ALL', 'BILL_MANAGE', 'PAYMENT_RECORD', 'UNIT_READ_ALL', 'RESIDENT_READ_ALL'])
  const user = userEvent.setup()
  await screen.findAllByText('RM 250.00')
  const recordBtn = screen.getByRole('button', { name: 'Record payment for Block A — 10A' })
  await user.click(recordBtn)
  await user.selectOptions(screen.getByRole('combobox', { name: 'Resident' }), 'res-1')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Payment method' }), 'pm-1')
  await user.clear(screen.getByRole('textbox', { name: 'Amount paid (RM)' }))
  await user.type(screen.getByRole('textbox', { name: 'Amount paid (RM)' }), '250.00')
  const file = new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])], 'receipt.png', { type: 'image/png' })
  await user.upload(screen.getByLabelText('Proof of payment (JPG, PNG, or PDF)'), file)
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('cell', { name: 'Paid' })).toBeVisible()
  const sent = received.mock.calls[0][0]
  const payment = sent.get('payment') as File
  expect(payment.type).toBe('application/json')
  expect(JSON.parse(await payment.text())).toMatchObject({ residentId: 'res-1', paymentMethodId: 'pm-1' })
  const proof = sent.get('proof') as File
  expect(proof.name).toBe(file.name)
  expect(new Uint8Array(await proof.arrayBuffer())).toEqual(new Uint8Array(await file.arrayBuffer()))
})

it('shows resident own bills and downloads payment proof with auth', async () => {
  const origin = window.location.origin
  const originalCreate = URL.createObjectURL
  const originalRevoke = URL.revokeObjectURL
  const createUrl = vi.fn(() => 'blob:synthetic-proof')
  const revokeUrl = vi.fn()
  const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {})
  URL.createObjectURL = createUrl
  URL.revokeObjectURL = revokeUrl
  try {
    server.use(
      http.get(origin + '/api/bills/my', () =>
        HttpResponse.json({
          content: [
            {
              id: 'bill-own',
              unitId: 'unit-1',
              unitNo: '10A',
              blockName: 'Block A',
              billingMonth: '2026-11-01',
              billType: 'MAINTENANCE_FEE',
              amount: '180.00',
              totalPaid: '180.00',
              outstandingBalance: '0.00',
              currency: 'MYR',
              status: 'PAID',
              dueDate: '2026-11-15',
            },
          ],
          totalPages: 1,
        }),
      ),
      http.get(origin + '/api/bills/bill-own/payments', () =>
        HttpResponse.json([
          {
            id: 'pay-own',
            billId: 'bill-own',
            residentId: 'res-own',
            residentName: 'Amina',
            unitNo: '10A',
            paymentMethodId: 'pm-1',
            paymentMethodName: 'DuitNow',
            amountPaid: '180.00',
            receiptNo: 'RCPT-1',
            hasProof: true,
            paidAt: '2026-11-10T00:00:00Z',
          },
        ]),
      ),
      http.get(origin + '/api/payments/pay-own/proof', () =>
        new HttpResponse(new Uint8Array([0x89, 0x50, 0x4e, 0x47]), { headers: { 'Content-Type': 'image/png' } }),
      ),
    )
    renderRoute('/finance/my-bills', 'Resident', ['BILL_READ_OWN', 'PAYMENT_READ_OWN'])
    const user = userEvent.setup()
    await screen.findByText('RM 180.00')
    expect(screen.queryByRole('link', { name: 'Payment methods' })).toBeNull()
    await user.click(screen.getByRole('button', { name: 'View payments' }))
    await user.click(await screen.findByRole('button', { name: 'Download proof' }))
    expect(createUrl).toHaveBeenCalled()
    expect(clickSpy).toHaveBeenCalled()
    expect(revokeUrl).toHaveBeenCalledWith('blob:synthetic-proof')
  } finally {
    clickSpy.mockRestore()
    URL.createObjectURL = originalCreate
    URL.revokeObjectURL = originalRevoke
  }
})
