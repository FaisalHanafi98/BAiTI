import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import '../src/i18n'

afterEach(() => {
  browserSession.store.setState({ session: { kind: 'signed-out' } })
})

function renderSignedIn(path: string, role: string, permissions: string[]) {
  browserSession.store.setState({
    session: {
      kind: 'signed-in',
      slug: 'taman-kenari',
      accessToken: 'synthetic',
      user: {
        name: 'Amina Salleh',
        userId: 'user-1',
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

describe('Wave 2 three-surface shell, 404 boundary, and auth ergonomics', () => {
  it('renders grouped staff console shell with tenant context and skip link', async () => {
    renderSignedIn('/dashboard', 'Manager', [
      'BLOCK_MANAGE',
      'UNIT_READ_ALL',
      'BILL_READ_ALL',
      'COMPLAINT_READ_ALL',
      'NOTIFICATION_READ_OWN',
    ])

    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content')
    expect(screen.getByText('taman-kenari')).toBeVisible()
    expect(screen.getByText('Amina Salleh')).toBeVisible()
    const nav = screen.getByRole('navigation', { name: 'Community workspace' })
    expect(within(nav).getByRole('link', { name: 'Property' })).toBeVisible()
    expect(within(nav).getByRole('link', { name: 'Bills' })).toBeVisible()
    expect(within(nav).getByRole('link', { name: 'Arrears' })).toBeVisible()
  })

  it('renders resident bottom-tab navigation with a More drawer for secondary modules', async () => {
    const user = userEvent.setup()
    renderSignedIn('/dashboard', 'Resident', [
      'BILL_READ_OWN',
      'COMPLAINT_READ_OWN',
      'MAINTENANCE_READ_OWN',
      'ANNOUNCEMENT_READ',
      'VISITOR_PREREG_READ_OWN',
      'FAMILY_MANAGE_OWN',
      'NOTIFICATION_READ_OWN',
    ])

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile navigation' })
    expect(within(mobileNav).getByRole('link', { name: 'Overview' })).toBeVisible()
    expect(within(mobileNav).getByRole('link', { name: 'My bills' })).toBeVisible()
    expect(within(mobileNav).getByRole('link', { name: 'My complaints' })).toBeVisible()

    await user.click(within(mobileNav).getByRole('button', { name: 'More' }))
    const drawer = screen.getByRole('dialog', { name: 'More' })
    expect(within(drawer).getByRole('link', { name: 'My requests' })).toBeVisible()
    expect(within(drawer).getByRole('link', { name: 'My visitors' })).toBeVisible()
    expect(within(drawer).getByRole('link', { name: 'My household' })).toBeVisible()

    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'More' })).toBeNull())
  })

  it('renders guard kiosk shell with high-contrast gate actions', async () => {
    renderSignedIn('/dashboard', 'Guard', [
      'VISITOR_CHECKIN',
      'VISITOR_CHECKOUT',
      'VISITOR_READ_ONSITE',
      'UNIT_READ_ALL',
      'RESIDENT_READ_ALL',
      'FACILITY_READ',
      'ANNOUNCEMENT_READ',
      'EVENT_READ',
    ])

    const shell = document.querySelector('.layout')
    expect(shell).toHaveAttribute('data-surface', 'guard')
    expect(screen.getByRole('link', { name: 'Guardhouse console' })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Property' })).toBeVisible()
  })

  it('renders a neutral 404 screen for unknown signed-in routes', () => {
    renderSignedIn('/unknown-tenant-object', 'Resident', ['BILL_READ_OWN'])
    expect(screen.getByRole('heading', { name: "We can't find that page" })).toBeVisible()
    expect(screen.getByRole('link', { name: 'Back to overview' })).toHaveAttribute('href', '/dashboard')
  })

  it('redirects signed-in visits to /login and /password back to /dashboard', () => {
    const first = renderSignedIn('/login', 'Manager', ['BLOCK_MANAGE'])
    expect(screen.queryByRole('heading', { name: "We can't find that page" })).toBeNull()
    expect(screen.getByRole('heading', { name: /Welcome, Amina Salleh/ })).toBeVisible()
    first.unmount()

    renderSignedIn('/password', 'Resident', ['BILL_READ_OWN'])
    expect(screen.queryByRole('heading', { name: "We can't find that page" })).toBeNull()
    expect(screen.getByRole('heading', { name: /Welcome, Amina Salleh/ })).toBeVisible()
  })

  it('provides password visibility toggle and live complexity checklist on auth screens', async () => {
    const user = userEvent.setup()
    browserSession.store.setState({ session: { kind: 'signed-out' } })
    const queries = new QueryClient({
      defaultOptions: { queries: { retry: false }, mutations: { gcTime: 0 } },
    })
    const { unmount } = render(
      <QueryClientProvider client={queries}>
        <MemoryRouter initialEntries={['/login']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    const loginPwd = screen.getByLabelText('Password')
    expect(loginPwd).toHaveAttribute('type', 'password')
    const toggle = screen.getByRole('button', { name: 'Show password' })
    expect(toggle).toHaveClass('secondary')
    await user.click(toggle)
    expect(loginPwd).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true')
    unmount()

    browserSession.store.setState({
      session: {
        kind: 'password-required',
        slug: 'taman-kenari',
        accessToken: 'synthetic',
        user: {
          userId: 'u-1',
          tenantId: 't-1',
          name: 'Amina',
          email: 'amina@example.invalid',
          role: 'Resident',
          permissions: [],
          mustChangePassword: true,
        },
      },
    })
    render(
      <QueryClientProvider client={queries}>
        <MemoryRouter initialEntries={['/password']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(screen.getByText('At least 8 characters')).toBeVisible()
    expect(screen.getByText('Uppercase and lowercase letters')).toBeVisible()
    await user.type(screen.getByLabelText('New password'), 'Abcdef1!')
    const satisfied = screen.getAllByTestId('pwd-rule-met')
    expect(satisfied.length).toBeGreaterThanOrEqual(4)
  })
})
