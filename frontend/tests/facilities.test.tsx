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

it('gating hides Admin facility buttons from Residents while showing facilities list', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/facilities', () =>
      HttpResponse.json({
        content: [
          {
            id: 'fac-1',
            name: 'Clubhouse Hall',
            location: 'Level 1',
            capacity: 60,
            rules: 'No smoking',
            status: 'AVAILABLE',
          },
        ],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
  )
  renderRoute('/facilities', 'Resident', ['FACILITY_READ', 'BOOKING_CREATE_OWN', 'BOOKING_READ_OWN'])
  expect(await screen.findByText('Clubhouse Hall')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Add facility' })).toBeNull()
  expect(screen.getByRole('button', { name: 'Book slot' })).toBeVisible()
})

it('validates booking form and maps 409 SLOT_TAKEN conflict cleanly', async () => {
  const origin = window.location.origin
  let conflict = false
  const booking = {
    id: 'bk-1',
    facilityId: 'fac-1',
    facilityName: 'BBQ Pit 1',
    facilityStatus: 'AVAILABLE',
    residentId: 'res-1',
    residentName: 'Amina',
    unitNo: '10A',
    bookingDate: '2099-12-01',
    timeSlot: '18:00-20:00',
    status: 'PENDING',
    createdAt: '2026-11-27T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
  }
  server.use(
    http.get(origin + '/api/facilities', () =>
      HttpResponse.json({
        content: [{ id: 'fac-1', name: 'BBQ Pit 1', status: 'AVAILABLE' }],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
    http.get(origin + '/api/facilities/fac-1/slots', () =>
      HttpResponse.json(conflict ? [{ timeSlot: '18:00-20:00', status: 'PENDING' }] : []),
    ),
    http.post(origin + '/api/facility-bookings', () => {
      if (conflict) {
        return HttpResponse.json(
          { status: 409, detail: 'SLOT_TAKEN', errors: [{ field: 'timeSlot', message: 'SLOT_TAKEN' }] },
          { status: 409 },
        )
      }
      conflict = true
      return HttpResponse.json(booking, { status: 201 })
    }),
    http.get(origin + '/api/facility-bookings/my', () =>
      HttpResponse.json({ content: [booking], totalElements: 1, totalPages: 1, page: 0, size: 20 }),
    ),
  )

  renderRoute('/facilities/book', 'Resident', ['FACILITY_READ', 'BOOKING_CREATE_OWN', 'BOOKING_READ_OWN'])
  const user = userEvent.setup()
  await screen.findByRole('option', { name: /BBQ Pit 1/ })
  await user.selectOptions(screen.getByRole('combobox', { name: 'Facility' }), 'fac-1')
  const dateInput = screen.getByLabelText('Booking date')
  await user.clear(dateInput)
  await user.type(dateInput, '2099-12-01')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Time slot' }), '18:00-20:00')
  await user.click(screen.getByRole('button', { name: 'Submit booking' }))
  const table = await screen.findByRole('table')
  expect(within(table).getByText('18:00-20:00')).toBeVisible()
  expect(within(table).getByText('Pending')).toBeVisible()

  // Second attempt hits 409 SLOT_TAKEN and renders explicit conflict alert
  await user.click(screen.getByRole('link', { name: 'Book facility' }))
  await screen.findByRole('option', { name: /BBQ Pit 1/ })
  await user.selectOptions(screen.getByRole('combobox', { name: 'Facility' }), 'fac-1')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Time slot' }), '18:00-20:00')
  await user.click(screen.getByRole('button', { name: 'Submit booking' }))
  expect(await screen.findByRole('alert')).toHaveTextContent(/already reserved/i)
})

it('manager approves pending booking on approvals queue', async () => {
  const origin = window.location.origin
  let status: 'PENDING' | 'APPROVED' = 'PENDING'
  server.use(
    http.get(origin + '/api/facilities', () =>
      HttpResponse.json({
        content: [{ id: 'fac-1', name: 'Badminton Court', status: 'AVAILABLE' }],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
    http.get(origin + '/api/facility-bookings', () =>
      HttpResponse.json({
        content: [
          {
            id: 'bk-9',
            facilityId: 'fac-1',
            facilityName: 'Badminton Court',
            facilityStatus: 'AVAILABLE',
            residentId: 'res-1',
            residentName: 'Amina',
            unitNo: '10A',
            bookingDate: '2099-12-01',
            timeSlot: '08:00-10:00',
            status,
            approvedByName: status === 'APPROVED' ? 'Manager Ali' : undefined,
          },
        ],
        totalElements: 1,
        totalPages: 1,
        page: 0,
        size: 20,
      }),
    ),
    http.post(origin + '/api/facility-bookings/bk-9/approval', () => {
      status = 'APPROVED'
      return HttpResponse.json({ id: 'bk-9', status: 'APPROVED', approvedByName: 'Manager Ali' })
    }),
  )

  renderRoute('/facilities/approvals', 'Manager', ['FACILITY_READ', 'BOOKING_READ_ALL', 'BOOKING_APPROVE'])
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Approve' }))
  const table = await screen.findByRole('table')
  expect(await within(table).findByText('Approved')).toBeVisible()
})
