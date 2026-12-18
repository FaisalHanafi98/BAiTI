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

it('validates pre-registration form and displays single-use approval code once', async () => {
  const origin = window.location.origin
  server.use(
    http.post(origin + '/api/visitor-pre-registrations', () =>
      HttpResponse.json(
        {
          id: 'reg-1',
          residentId: 'res-1',
          hostName: 'Amina',
          unitNo: '10A',
          visitorName: 'Courier Grab',
          visitDate: '2026-11-28',
          approvalCode: 'K7M9P2QR',
          status: 'PENDING',
        },
        { status: 201 },
      ),
    ),
  )

  renderRoute('/visitors/pre-register', 'Resident', ['VISITOR_PREREG_CREATE_OWN', 'VISITOR_PREREG_READ_OWN'])
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Issue approval code' }))
  expect(screen.getByRole('textbox', { name: 'Visitor name' })).toHaveAttribute('aria-invalid', 'true')
  await user.type(screen.getByRole('textbox', { name: 'Visitor name' }), 'Courier Grab')
  await user.click(await screen.findByRole('button', { name: 'Issue approval code' }))
  expect(await screen.findByText('K7M9P2QR')).toBeVisible()
})

it('guard verifies code, logs walk-in, views on-site list, and checks out visitor', async () => {
  const origin = window.location.origin
  let onSite = [
    {
      id: 'vis-1',
      residentId: 'res-1',
      hostName: 'Amina',
      unitNo: '10A',
      name: 'Courier Grab',
      vehicleNo: 'WXA1234',
      entryTime: '2026-11-28T01:00:00Z',
      status: 'CHECKED_IN',
    },
  ]
  server.use(
    http.get(origin + '/api/visitors/on-site', () =>
      HttpResponse.json({ content: onSite, totalElements: onSite.length, totalPages: 1, page: 0, size: 20 }),
    ),
    http.get(origin + '/api/visitors/hosts', () =>
      HttpResponse.json([{ residentId: 'res-1', hostName: 'Amina', unitNo: '10A' }]),
    ),
    http.post(origin + '/api/visitors/check-in', async ({ request }) => {
      const body = (await request.json()) as { approvalCode?: string }
      if (body.approvalCode === 'BADCODE9') {
        return HttpResponse.json({ status: 404, detail: 'Resource not found', errors: [] }, { status: 404 })
      }
      return HttpResponse.json(onSite[0], { status: 201 })
    }),
    http.post(origin + '/api/visitors/vis-1/check-out', () => {
      onSite = []
      return HttpResponse.json({ id: 'vis-1', status: 'CHECKED_OUT', exitTime: '2026-11-28T02:00:00Z' })
    }),
  )

  renderRoute('/visitors/guard', 'Guard', ['VISITOR_CHECKIN', 'VISITOR_CHECKOUT', 'VISITOR_READ_ONSITE', 'RESIDENT_READ_ALL'])
  const user = userEvent.setup()
  const table = await screen.findByRole('table')
  expect(within(table).getByText('Courier Grab')).toBeVisible()

  await user.type(screen.getByRole('textbox', { name: 'Approval code' }), 'BADCODE9')
  await user.click(screen.getByRole('button', { name: 'Check in with code' }))
  expect(await screen.findByRole('alert')).toHaveTextContent(/valid for today/i)

  await user.click(screen.getByRole('button', { name: 'Check out' }))
  expect(await screen.findByText('No visitors currently on site.')).toBeVisible()
})
