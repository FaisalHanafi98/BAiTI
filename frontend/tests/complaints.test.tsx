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

it('manages complaint categories and surfaces 409 when referenced', async () => {
  const origin = window.location.origin
  const items: { id: string; name: string; description: string | null }[] = [
    { id: 'cat-1', name: 'Lighting', description: 'Street lamps' },
  ]
  server.use(
    http.get(origin + '/api/complaint-categories', () => HttpResponse.json(items)),
    http.post(origin + '/api/complaint-categories', async ({ request }) => {
      const body = (await request.json()) as { name: string; description?: string }
      const next = { id: 'cat-2', name: body.name, description: body.description ?? null }
      items.push(next)
      return HttpResponse.json(next, { status: 201 })
    }),
    http.delete(origin + '/api/complaint-categories/cat-1', () =>
      HttpResponse.json({ detail: 'Other records still reference this resource' }, { status: 409 }),
    ),
  )
  renderRoute('/complaints/categories', 'Admin', ['COMPLAINT_CATEGORY_MANAGE'])
  const user = userEvent.setup()
  await screen.findByRole('cell', { name: 'Lighting' })
  await user.click(screen.getByRole('button', { name: 'Add category' }))
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Security')
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('cell', { name: 'Security' })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Delete Lighting' }))
  await user.click(screen.getByRole('button', { name: 'Delete' }))
  expect(await screen.findByRole('alert')).toBeVisible()
})

it('validates and submits a resident complaint into detail trail', async () => {
  const origin = window.location.origin
  const detailState = {
    id: 'cmp-1',
    residentId: 'res-1',
    residentName: 'Amina',
    unitId: 'unit-1',
    unitNo: '10A',
    blockName: 'Block A',
    categoryId: 'cat-1',
    categoryName: 'Lighting',
    title: 'Broken street lamp',
    description: 'Flickers at gate',
    status: 'OPEN' as 'OPEN' | 'RESOLVED' | 'CLOSED',
    submittedAt: '2026-11-10T00:00:00Z',
    updates: [
      {
        id: 'upd-1',
        userId: 'actor-1',
        updatedByName: 'Amina',
        message: 'Complaint submitted',
        status: 'OPEN',
        createdAt: '2026-11-10T00:00:00Z',
      },
    ],
  }
  server.use(
    http.get(origin + '/api/complaint-categories', () => HttpResponse.json([{ id: 'cat-1', name: 'Lighting' }])),
    http.post(origin + '/api/complaints', () => HttpResponse.json(detailState, { status: 201 })),
    http.get(origin + '/api/complaints/cmp-1', () => HttpResponse.json(detailState)),
  )
  renderRoute('/complaints/new', 'Resident', ['COMPLAINT_CREATE_OWN', 'COMPLAINT_READ_OWN'])
  const user = userEvent.setup()
  expect(screen.queryByRole('link', { name: 'Complaint categories' })).toBeNull()
  await screen.findByRole('option', { name: 'Lighting' })
  await user.click(screen.getByRole('button', { name: 'Submit complaint' }))
  expect(screen.getByRole('textbox', { name: 'Title' })).toHaveAttribute('aria-invalid', 'true')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Category' }), 'cat-1')
  await user.type(screen.getByRole('textbox', { name: 'Title' }), 'Broken street lamp')
  await user.type(screen.getByRole('textbox', { name: 'Details' }), 'Flickers at gate')
  await user.click(screen.getByRole('button', { name: 'Submit complaint' }))
  expect(await screen.findByRole('heading', { name: 'Broken street lamp' })).toBeVisible()
  expect(await screen.findByText('Complaint submitted')).toBeVisible()
})

it('requires resolution note for staff and lets resident confirm closed', async () => {
  const origin = window.location.origin
  let status: 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' = 'IN_PROGRESS'
  const trail = [
    { id: 'u1', userId: 'u-res', updatedByName: 'Amina', message: 'Complaint submitted', status: 'OPEN', createdAt: '2026-11-10T00:00:00Z' },
    { id: 'u2', userId: 'u-mgr', updatedByName: 'Manager', message: 'Technician assigned', status: 'IN_PROGRESS', createdAt: '2026-11-10T01:00:00Z' },
  ]
  server.use(
    http.get(origin + '/api/complaints/cmp-2', () =>
      HttpResponse.json({
        id: 'cmp-2',
        residentId: 'res-1',
        residentName: 'Amina',
        unitId: 'unit-1',
        unitNo: '10A',
        blockName: 'Block A',
        categoryId: 'cat-1',
        categoryName: 'Lighting',
        title: 'Gate buzzer offline',
        description: 'No sound at guardhouse',
        status,
        submittedAt: '2026-11-10T00:00:00Z',
        updates: trail,
      }),
    ),
    http.post(origin + '/api/complaints/cmp-2/updates', async ({ request }) => {
      const body = (await request.json()) as { status: 'RESOLVED' | 'CLOSED'; message?: string }
      status = body.status
      trail.push({
        id: `u${trail.length + 1}`,
        userId: 'actor-1',
        updatedByName: 'Manager',
        message: body.message ?? 'Confirmed',
        status: body.status,
        createdAt: '2026-11-10T02:00:00Z',
      })
      return HttpResponse.json({ status })
    }),
  )
  renderRoute('/complaints/cmp-2', 'Manager', ['COMPLAINT_READ_ALL', 'COMPLAINT_PROGRESS'])
  const user = userEvent.setup()
  await screen.findByRole('button', { name: 'Mark resolved' })
  await user.click(screen.getByRole('button', { name: 'Mark resolved' }))
  expect(screen.getByRole('textbox', { name: 'Update message' })).toHaveAttribute('aria-invalid', 'true')
  await user.type(screen.getByRole('textbox', { name: 'Update message' }), 'Replaced intercom power supply')
  await user.click(screen.getByRole('button', { name: 'Mark resolved' }))
  expect(await screen.findByText('Replaced intercom power supply')).toBeVisible()
  expect(await screen.findByRole('button', { name: 'Confirm closed' })).toBeVisible()
})
