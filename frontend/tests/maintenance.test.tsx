import { render, screen } from '@testing-library/react'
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

it('validates description and raises a high-priority maintenance request', async () => {
  const origin = window.location.origin
  const created = {
    id: 'mnt-1',
    unitId: 'unit-1',
    unitNo: '10A',
    blockName: 'Block A',
    requestedById: 'actor-1',
    requestedByName: 'Amina',
    description: 'Roof leak above master bedroom',
    priority: 'HIGH',
    status: 'PENDING',
    createdAt: '2026-11-10T00:00:00Z',
    updatedAt: '2026-11-10T00:00:00Z',
  }
  server.use(
    http.post(origin + '/api/maintenance-requests', () => HttpResponse.json(created, { status: 201 })),
    http.get(origin + '/api/maintenance-requests/mnt-1', () => HttpResponse.json(created)),
  )
  renderRoute('/maintenance/new', 'Resident', ['MAINTENANCE_CREATE_OWN', 'MAINTENANCE_READ_OWN'])
  const user = userEvent.setup()
  expect(screen.queryByRole('link', { name: 'Maintenance' })).toBeNull()
  await user.click(await screen.findByRole('button', { name: 'Raise request' }))
  expect(screen.getByRole('textbox', { name: 'Issue description' })).toHaveAttribute('aria-invalid', 'true')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Priority' }), 'HIGH')
  await user.type(screen.getByRole('textbox', { name: 'Issue description' }), 'Roof leak above master bedroom')
  await user.click(await screen.findByRole('button', { name: 'Raise request' }))
  expect(await screen.findByText('Roof leak above master bedroom')).toBeVisible()
  expect(screen.getByText('Pending')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Approve request' })).toBeNull()
})

it('requires rejection message and advances maintenance request through completion', async () => {
  const origin = window.location.origin
  let status: 'PENDING' | 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' = 'PENDING'
  server.use(
    http.get(origin + '/api/maintenance-requests/mnt-2', () =>
      HttpResponse.json({
        id: 'mnt-2',
        unitId: 'unit-1',
        unitNo: '10A',
        blockName: 'Block A',
        requestedById: 'u-res',
        requestedByName: 'Amina',
        description: 'Corridor tile cracked',
        priority: 'URGENT',
        status,
        createdAt: '2026-11-10T00:00:00Z',
        updatedAt: '2026-11-10T00:00:00Z',
      }),
    ),
    http.post(origin + '/api/maintenance-requests/mnt-2/transition', async ({ request }) => {
      const body = (await request.json()) as { status: 'APPROVED' | 'IN_PROGRESS' | 'COMPLETED' }
      status = body.status
      return HttpResponse.json({ id: 'mnt-2', status })
    }),
  )
  renderRoute('/maintenance/mnt-2', 'Manager', ['MAINTENANCE_READ_ALL', 'MAINTENANCE_PROGRESS'])
  const user = userEvent.setup()
  await screen.findByRole('button', { name: 'Reject request' })
  await user.click(screen.getByRole('button', { name: 'Reject request' }))
  expect(screen.getByRole('textbox', { name: 'Update message' })).toHaveAttribute('aria-invalid', 'true')
  await user.click(screen.getByRole('button', { name: 'Approve request' }))
  await user.click(await screen.findByRole('button', { name: 'Start work' }))
  await user.click(await screen.findByRole('button', { name: 'Mark completed' }))
  expect(await screen.findByText('Completed')).toBeVisible()
})
