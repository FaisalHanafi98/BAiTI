import { render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, expect, it } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import '../src/i18n'
import { server } from './server'

afterEach(() => browserSession.store.setState({ session: { kind: 'signed-out' } }))

function renderDashboard(role: string, permissions: string[]) {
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
      <MemoryRouter initialEntries={['/dashboard']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

it('renders staff dashboard stat cards and recent audit activity', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/dashboard', () =>
      HttpResponse.json({
        role: 'Manager',
        view: 'STAFF',
        staff: {
          openComplaints: 4,
          pendingMaintenance: 3,
          unpaidOrOverdueBills: 7,
          totalUnits: 20,
          occupiedUnits: 15,
          occupancyPercent: 75,
        },
        unreadNotifications: 2,
        recentActivity: [
          {
            kind: 'AUDIT',
            title: 'COMPLAINT_SUBMITTED',
            detail: 'Amina',
            occurredAt: '2026-11-27T00:00:00Z',
          },
        ],
      }),
    ),
  )
  renderDashboard('Manager', ['COMPLAINT_READ_ALL'])
  expect(await screen.findByText('75%')).toBeVisible()
  expect(screen.getByText('15 / 20 units')).toBeVisible()
  expect(screen.getByText('COMPLAINT_SUBMITTED')).toBeVisible()
})

it('renders resident dashboard balance and open items', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/dashboard', () =>
      HttpResponse.json({
        role: 'Resident',
        view: 'RESIDENT',
        resident: {
          outstandingBalance: '250.00',
          openBills: 1,
          openComplaints: 2,
          openMaintenance: 1,
        },
        unreadNotifications: 1,
        recentActivity: [
          {
            kind: 'NOTIFICATION',
            title: 'Bill issued',
            detail: 'RM 250.00 due 2026-11-15',
            occurredAt: '2026-11-27T00:00:00Z',
          },
        ],
      }),
    ),
  )
  renderDashboard('Resident', ['BILL_READ_OWN'])
  expect(await screen.findByText('RM 250.00')).toBeVisible()
  expect(screen.getByText('Bill issued')).toBeVisible()
})
