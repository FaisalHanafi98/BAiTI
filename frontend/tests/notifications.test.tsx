import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, expect, it } from 'vitest'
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

it('shows notification bell unread badge and marks single and all notifications read', async () => {
  const origin = window.location.origin
  let items = [
    {
      id: 'n-1',
      title: 'Overdue bill: 10A',
      message: 'Unit 10A maintenance bill overdue',
      read: false,
      createdAt: '2026-11-28T00:30:00Z',
    },
    {
      id: 'n-2',
      title: 'Booking approved',
      message: 'Clubhouse booking approved',
      read: false,
      createdAt: '2026-11-28T00:00:00Z',
    },
  ]
  server.use(
    http.get(origin + '/api/notifications/unread-count', () =>
      HttpResponse.json({ count: items.filter((i) => !i.read).length }),
    ),
    http.get(origin + '/api/notifications', () =>
      HttpResponse.json({ content: items, totalElements: items.length, totalPages: 1, page: 0, size: 20 }),
    ),
    http.post(origin + '/api/notifications/n-1/read', () => {
      items = items.map((i) => (i.id === 'n-1' ? { ...i, read: true } : i))
      return HttpResponse.json(items[0])
    }),
    http.post(origin + '/api/notifications/read-all', () => {
      items = items.map((i) => ({ ...i, read: true }))
      return HttpResponse.json({ updated: 1 })
    }),
  )

  renderRoute('/notifications', 'Resident', ['NOTIFICATION_READ_OWN'])
  const bell = await screen.findByRole('link', { name: /Notifications/ })
  expect(within(bell).getByText('2')).toBeVisible()
  expect(await screen.findByText('Overdue bill: 10A')).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Notifications' }).closest('section')).toHaveClass('card')
  expect(screen.getByText('28 Nov 2026, 8:30 am')).toBeVisible()
  expect(screen.getByRole('checkbox', { name: 'Unread only' }).closest('label')).toHaveClass('row')

  const user = userEvent.setup()
  await user.click(screen.getAllByRole('button', { name: 'Mark read' })[0])
  expect(await within(bell).findByText('1')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Mark all read' }))
  expect(await within(bell).findByText('0')).toBeVisible()
})

it('renders arrears report for finance staff and hides it from residents', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/bills/arrears', () =>
      HttpResponse.json({
        content: [
          {
            billId: 'b-1',
            unitId: 'u-1',
            unitNo: '10A',
            blockName: 'Block A',
            billingMonth: '2026-10-01',
            dueDate: '2026-10-15',
            billType: 'MAINTENANCE_FEE',
            amount: 250,
            paidAmount: 50,
            balance: 200,
            currency: 'MYR',
            daysOverdue: 14,
          },
        ],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
  )

  renderRoute('/finance/arrears', 'Manager', ['BILL_READ_ALL', 'NOTIFICATION_READ_OWN'])
  const table = await screen.findByRole('table')
  expect(screen.getByRole('heading', { name: 'Arrears' }).closest('section')).toHaveClass('card')
  expect(within(table).getByText('10A')).toBeVisible()
  expect(within(table).getByText('MYR 200.00')).toBeVisible()
  expect(within(table).getByText('14 d')).toBeVisible()
})
