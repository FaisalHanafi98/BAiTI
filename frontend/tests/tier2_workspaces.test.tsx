import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import { currentBillingMonth, defaultDueDate } from '../src/lib/dates'
import '../src/i18n'
import { server } from './server'

afterEach(() => {
  browserSession.store.setState({ session: { kind: 'signed-out' } })
})

function renderRoute(path: string, role: string, permissions: string[]) {
  browserSession.store.setState({
    session: {
      kind: 'signed-in',
      slug: 'taman-kenari',
      accessToken: 'synthetic',
      user: {
        name: 'Amina Salleh',
        userId: 'actor-1',
        tenantId: 'tenant-1',
        role,
        permissions,
      },
    },
  })
  const queries = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { gcTime: 0 } },
  })
  return render(
    <QueryClientProvider client={queries}>
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('Wave 4 Tier 2 CRUD drawers, grouped roles, search filters, and defaults', () => {
  it('opens Property editors inside SlideOverDrawer and deletes via ConfirmDialog', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/blocks', () =>
        HttpResponse.json({
          content: [{ id: 'b-1', name: 'Jalan Kenari', description: 'Phase 1' }],
          totalPages: 1,
        }),
      ),
      http.get(origin + '/api/units', () => HttpResponse.json({ content: [], totalPages: 0 })),
    )

    renderRoute('/property', 'Admin', ['BLOCK_MANAGE', 'UNIT_READ_ALL', 'UNIT_MANAGE'])
    const user = userEvent.setup()

    await user.click(await screen.findByRole('button', { name: 'Add block' }))
    const drawer = await screen.findByRole('dialog', { name: 'Add block' })
    expect(within(drawer).getByRole('textbox', { name: 'Name' })).toBeVisible()
    await user.keyboard('{Escape}')

    await user.click(screen.getByRole('button', { name: 'Delete Jalan Kenari' }))
    const confirmDialog = await screen.findByRole('dialog', { name: 'Delete Jalan Kenari?' })
    expect(within(confirmDialog).getByRole('button', { name: 'Delete' })).toBeVisible()
  })

  it('groups permissions by module inside Roles SlideOverDrawer', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/roles', () =>
        HttpResponse.json({
          content: [{ id: 'r-1', name: 'Treasurer', description: 'Finance team', system: false }],
          totalPages: 1,
        }),
      ),
      http.get(origin + '/api/roles/permissions', () =>
        HttpResponse.json([
          { id: 'p1', code: 'BILL_READ_ALL', module: 'finance', description: 'View bills' },
          { id: 'p2', code: 'UNIT_READ_ALL', module: 'property', description: 'View units' },
        ]),
      ),
      http.get(origin + '/api/roles/r-1', () =>
        HttpResponse.json({
          id: 'r-1',
          name: 'Treasurer',
          system: false,
          permissions: ['BILL_READ_ALL'],
        }),
      ),
    )

    renderRoute('/people/roles', 'Admin', ['ROLE_MANAGE'])
    const user = userEvent.setup()
    await user.click(await screen.findByRole('button', { name: 'Edit permissions for Treasurer' }))

    const drawer = await screen.findByRole('dialog', { name: /Treasurer/i })
    expect(await within(drawer).findByRole('group', { name: /finance/i })).toBeVisible()
    expect(within(drawer).getByRole('group', { name: /property/i })).toBeVisible()
  })

  it('uses dynamic current month and due date defaults plus MoneyInput in Bills drawer', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/bills', () =>
        HttpResponse.json({
          content: [
            {
              id: 'bill-a',
              unitId: 'u-1',
              blockName: 'Block A',
              unitNo: '12A',
              billingMonth: '2026-12-01',
              billType: 'MAINTENANCE_FEE',
              amount: '150.00',
              outstandingBalance: '150.00',
              status: 'UNPAID',
            },
            {
              id: 'bill-b',
              unitId: 'u-2',
              blockName: 'Block B',
              unitNo: '99C',
              billingMonth: '2026-12-01',
              billType: 'SINKING_FUND',
              amount: '50.00',
              outstandingBalance: '50.00',
              status: 'UNPAID',
            },
          ],
          totalPages: 1,
        }),
      ),
      http.get(origin + '/api/units', () => HttpResponse.json({ content: [], totalPages: 0 })),
      http.get(origin + '/api/residents', () => HttpResponse.json({ content: [], totalPages: 0 })),
      http.get(origin + '/api/payment-methods', () => HttpResponse.json([])),
    )

    renderRoute('/finance/bills', 'Manager', [
      'BILL_READ_ALL',
      'BILL_MANAGE',
      'PAYMENT_RECORD',
      'UNIT_READ_ALL',
    ])
    const user = userEvent.setup()
    await screen.findByText('Block A — 12A')

    await user.type(screen.getByRole('searchbox', { name: /Search/i }), '99C')
    expect(screen.queryByText('Block A — 12A')).toBeNull()
    expect(screen.getByText('Block B — 99C')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Issue bill' }))
    const drawer = await screen.findByRole('dialog', { name: 'Issue bill' })
    expect(within(drawer).getByLabelText('Billing month')).toHaveValue(currentBillingMonth())
    expect(within(drawer).getByLabelText('Due date')).toHaveValue(defaultDueDate())
    expect(within(drawer).getByRole('textbox', { name: 'Amount (RM)' })).toHaveAttribute(
      'inputmode',
      'decimal',
    )
  })

  it('filters Users list client-side and opens deactivation inside ConfirmDialog', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/users', () =>
        HttpResponse.json({
          content: [
            {
              id: 'u-1',
              name: 'Amina Salleh',
              email: 'amina@example.invalid',
              roleId: 'r-1',
              roleName: 'Resident',
              status: 'ACTIVE',
            },
            {
              id: 'u-2',
              name: 'Budi Santoso',
              email: 'budi@example.invalid',
              roleId: 'r-1',
              roleName: 'Resident',
              status: 'ACTIVE',
            },
          ],
          totalPages: 1,
        }),
      ),
      http.get(origin + '/api/roles', () =>
        HttpResponse.json({ content: [{ id: 'r-1', name: 'Resident' }], totalPages: 1 }),
      ),
    )

    renderRoute('/people/users', 'Admin', ['USER_MANAGE'])
    const user = userEvent.setup()
    await screen.findByText('amina@example.invalid')

    await user.type(screen.getByRole('searchbox', { name: /Search/i }), 'budi')
    expect(screen.queryByText('amina@example.invalid')).toBeNull()
    expect(screen.getByText('budi@example.invalid')).toBeVisible()

    await user.click(screen.getByRole('button', { name: 'Deactivate Budi Santoso' }))
    const dialog = await screen.findByRole('dialog', { name: 'Deactivate Budi Santoso' })
    expect(within(dialog).getByRole('button', { name: 'Deactivate' })).toBeVisible()
  })

  it('opens Facilities delete confirmation in an accessible ConfirmDialog', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/facilities', () =>
        HttpResponse.json({
          content: [{ id: 'fac-1', name: 'Clubhouse Hall', status: 'AVAILABLE' }],
          totalPages: 1,
        }),
      ),
    )

    renderRoute('/facilities', 'Admin', ['FACILITY_READ', 'FACILITY_MANAGE'])
    const user = userEvent.setup()
    await screen.findByRole('cell', { name: 'Clubhouse Hall' })

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    const dialog = await screen.findByRole('dialog', { name: 'Delete facility Clubhouse Hall?' })
    expect(within(dialog).getByRole('button', { name: 'Delete' })).toBeVisible()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Delete facility Clubhouse Hall?' })).toBeNull()
  })
})
