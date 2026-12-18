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

it('shows targeted announcement feed to Resident without staff compose button', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/announcements', () =>
      HttpResponse.json({
        content: [
          {
            id: 'ann-1',
            title: 'Water Tank Servicing',
            content: 'Maintenance on Sunday morning',
            postedById: 'mgr-1',
            postedByName: 'Manager Ali',
            targetAudience: 'OWNERS',
            hasAttachment: false,
            postedAt: '2026-11-27T01:00:00Z',
          },
        ],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
  )

  renderRoute('/community', 'Resident', ['ANNOUNCEMENT_READ'])
  expect(await screen.findByText('Water Tank Servicing')).toBeVisible()
  expect(screen.getByText('Owners')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Post announcement' })).toBeNull()
})

it('validates announcement composer and submits multipart form', async () => {
  const origin = window.location.origin
  const created = {
    id: 'ann-2',
    title: 'Owner AGM',
    content: 'Annual General Meeting in Level 2 Hall',
    postedById: 'actor-1',
    postedByName: 'Manager Ali',
    targetAudience: 'OWNERS',
    hasAttachment: false,
    postedAt: '2026-11-27T02:00:00Z',
  }
  const received = vi.fn<(body: FormData) => void>()
  server.use(
    http.post(origin + '/api/announcements', async ({ request }) => {
      received(await request.formData())
      return HttpResponse.json(created, { status: 201 })
    }),
    http.get(origin + '/api/announcements', () =>
      HttpResponse.json({
        content: [created],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
  )

  renderRoute('/community/compose', 'Manager', ['ANNOUNCEMENT_MANAGE', 'ANNOUNCEMENT_READ'])
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Publish announcement' }))
  expect(screen.getByRole('textbox', { name: 'Title' })).toHaveAttribute('aria-invalid', 'true')
  await user.type(screen.getByRole('textbox', { name: 'Title' }), 'Owner AGM')
  await user.type(screen.getByRole('textbox', { name: 'Message' }), 'Annual General Meeting in Level 2 Hall')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Target audience' }), 'OWNERS')
  await user.click(await screen.findByRole('button', { name: 'Publish announcement' }))
  expect(await screen.findByText('Owner AGM')).toBeVisible()
  const part = received.mock.calls[0][0].get('announcement') as File
  expect(part.type).toBe('application/json')
  expect(JSON.parse(await part.text())).toEqual({
    title: created.title, content: created.content, targetAudience: created.targetAudience,
  })
})

it('validates event end date >= start date and splits upcoming vs past events', async () => {
  const origin = window.location.origin
  const items = [
    {
      id: 'ev-1',
      title: 'Community Cleanup',
      startDate: '2099-12-05T09:00:00Z',
      endDate: '2099-12-05T12:00:00Z',
      location: 'Main Lawn',
      description: 'Bring gloves',
      phase: 'UPCOMING',
    },
  ]
  server.use(
    http.get(origin + '/api/events', ({ request }) => {
      const scope = new URL(request.url).searchParams.get('scope')
      return HttpResponse.json({
        content: scope === 'PAST' ? [] : items,
        totalElements: scope === 'PAST' ? 0 : 25,
        totalPages: scope === 'PAST' ? 1 : 2,
        page: 0,
        size: 20,
      })
    }),
    http.post(origin + '/api/events', () => HttpResponse.json(items[0], { status: 201 })),
  )

  renderRoute('/community/events/manage', 'Manager', ['EVENT_MANAGE', 'EVENT_READ'])
  const user = userEvent.setup()
  await screen.findByText('Community Cleanup')
  expect(screen.getByText('Page 1 of 2')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Edit' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Delete' })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Add event' }))
  await user.type(screen.getByRole('textbox', { name: 'Title' }), 'Town Hall')
  await user.type(screen.getByLabelText('Start date and time'), '2099-12-10T14:00')
  await user.type(screen.getByLabelText('End date and time'), '2099-12-10T12:00')
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByText(/end.*after start/i)).toBeVisible()
})
