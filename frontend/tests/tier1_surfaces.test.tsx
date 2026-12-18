import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import '../src/i18n'
import { server } from './server'

afterEach(() => {
  browserSession.store.setState({ session: { kind: 'signed-out' } })
  vi.restoreAllMocks()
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

describe('Wave 3 Tier 1 expressive surfaces', () => {
  it('renders clickable KPI cards linked to permitted modules on Dashboard', async () => {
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
          unreadNotifications: 5,
          recentActivity: [],
        }),
      ),
    )

    renderRoute('/dashboard', 'Manager', [
      'COMPLAINT_READ_ALL',
      'BILL_READ_ALL',
      'NOTIFICATION_READ_OWN',
    ])

    const main = screen.getByRole('main')
    expect(await within(main).findByRole('link', { name: /Open complaints/i })).toHaveAttribute(
      'href',
      '/complaints',
    )
    expect(within(main).getByRole('link', { name: /Unpaid or overdue bills/i })).toHaveAttribute(
      'href',
      '/finance/bills',
    )
    expect(within(main).getByRole('link', { name: /Unread notifications/i })).toHaveAttribute(
      'href',
      '/notifications',
    )
  })

  it('confirms announcement deletion in FeedPage with ConfirmDialog', async () => {
    const origin = window.location.origin
    let deleted = false
    server.use(
      http.get(origin + '/api/announcements', () =>
        HttpResponse.json({
          content: deleted
            ? []
            : [
                {
                  id: 'ann-1',
                  title: 'Gotong-Royong Sunday',
                  content: 'Bring gardening gloves at 08:00.',
                  postedByName: 'Manager Ali',
                  targetAudience: 'ALL',
                  hasAttachment: false,
                  postedAt: '2026-11-27T01:00:00Z',
                },
              ],
          totalElements: deleted ? 0 : 1,
          totalPages: 1,
          page: 0,
          size: 20,
        }),
      ),
      http.delete(origin + '/api/announcements/ann-1', () => {
        deleted = true
        return new HttpResponse(null, { status: 204 })
      }),
    )

    renderRoute('/community', 'Manager', ['ANNOUNCEMENT_READ', 'ANNOUNCEMENT_MANAGE'])
    const user = userEvent.setup()
    await screen.findByText('Gotong-Royong Sunday')
    await user.click(screen.getByRole('button', { name: 'Delete' }))

    const dialog = await screen.findByRole('dialog')
    expect(within(dialog).getByText(/Gotong-Royong Sunday/i)).toBeVisible()
    expect(deleted).toBe(false)

    await user.click(within(dialog).getByRole('button', { name: 'Confirm' }))
    expect(await screen.findByText('Announcement deleted.')).toBeVisible()
    expect(deleted).toBe(true)
  })

  it('renders dark-forest digital visitor pass with Copy control and wires MyVisitors pagination', async () => {
    const origin = window.location.origin
    const user = userEvent.setup()
    const writeText = vi.spyOn(navigator.clipboard, 'writeText')

    server.use(
      http.post(origin + '/api/visitor-pre-registrations', () =>
        HttpResponse.json(
          {
            id: 'reg-99',
            visitorName: 'Aishah Grab',
            visitDate: '2026-12-20',
            approvalCode: 'H4P7N2WX',
            status: 'PENDING',
          },
          { status: 201 },
        ),
      ),
      http.get(origin + '/api/visitor-pre-registrations/my', ({ request }) => {
        const page = Number(new URL(request.url).searchParams.get('page') ?? '0')
        return HttpResponse.json({
          content: [
            {
              id: `reg-${page}`,
              visitorName: page === 0 ? 'Guest Page Zero' : 'Guest Page One',
              visitDate: '2026-12-20',
              status: 'PENDING',
            },
          ],
          totalElements: 25,
          totalPages: 2,
          page,
          size: 20,
        })
      }),
      http.get(origin + '/api/visitors/my', () =>
        HttpResponse.json({
          content: [],
          totalElements: 0,
          totalPages: 0,
          page: 0,
          size: 20,
        }),
      ),
    )

    const first = renderRoute('/visitors/pre-register', 'Resident', [
      'VISITOR_PREREG_CREATE_OWN',
      'VISITOR_PREREG_READ_OWN',
    ])
    await user.type(await screen.findByRole('textbox', { name: 'Visitor name' }), 'Aishah Grab')
    await user.click(screen.getByRole('button', { name: 'Issue approval code' }))

    const pass = await screen.findByRole('status')
    expect(pass).toHaveClass('bt-visitor-pass')
    expect(within(pass).getByText('H4P7N2WX').tagName).toBe('STRONG')

    await user.click(within(pass).getByRole('button', { name: 'Copy' }))
    expect(writeText).toHaveBeenCalledWith('H4P7N2WX')
    expect(await within(pass).findByRole('button', { name: 'Copied' })).toBeVisible()
    first.unmount()

    renderRoute('/visitors/my', 'Resident', ['VISITOR_PREREG_READ_OWN', 'VISITOR_PREREG_CREATE_OWN'])
    expect(await screen.findByText('Guest Page Zero')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(await screen.findByText('Guest Page One')).toBeVisible()
  })

  it('syncs interactive facility slot picker tiles with the Time slot combobox', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/facilities', () =>
        HttpResponse.json({
          content: [{ id: 'fac-1', name: 'Badminton Hall', status: 'AVAILABLE' }],
          totalElements: 1,
          totalPages: 1,
          page: 0,
          size: 100,
        }),
      ),
      http.get(origin + '/api/facilities/fac-1/slots', () =>
        HttpResponse.json([{ timeSlot: '10:00-12:00', status: 'APPROVED' }]),
      ),
    )

    renderRoute('/facilities/book', 'Resident', ['FACILITY_READ', 'BOOKING_CREATE_OWN'])
    const user = userEvent.setup()

    const reservedBtn = await screen.findByRole('button', { name: /10:00-12:00/ })
    expect(reservedBtn).toBeDisabled()

    const openBtn = screen.getByRole('button', { name: /14:00-16:00/ })
    expect(openBtn).toBeEnabled()
    await user.click(openBtn)

    expect(openBtn).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('combobox', { name: 'Time slot' })).toHaveValue('14:00-16:00')
  })
})
