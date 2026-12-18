import fs from 'node:fs'
import path from 'node:path'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import i18next from 'i18next'
import { http, HttpResponse } from 'msw'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, describe, expect, it } from 'vitest'
import { App } from '../src/App'
import { browserSession } from '../src/auth/browser'
import en from '../src/i18n/en.json'
import '../src/i18n'
import { server } from './server'

function collectLeaves(obj: unknown, prefix = ''): Record<string, string> {
  if (typeof obj === 'string') return { [prefix]: obj }
  if (!obj || typeof obj !== 'object') return {}
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k
    Object.assign(out, collectLeaves(v, next))
  }
  return out
}

function extractPlaceholders(value: string) {
  return Array.from(value.matchAll(/\{\{([^}]+)\}\}/g), (m) => m[1].trim()).sort()
}

afterEach(async () => {
  browserSession.store.setState({ session: { kind: 'signed-out' } })
  window.localStorage.removeItem('baiti.lang')
  await i18next.changeLanguage('en')
  document.documentElement.lang = 'en'
})

function renderRoute(route: string, role: string, permissions: string[]) {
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
      <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

describe('Wave 5 operations confirmation, Guard ergonomics, and Bahasa Melayu i18n parity', () => {
  it('provides 100% key and placeholder parity in ms.json and toggles EN/BM cleanly', async () => {
    const msPath = path.resolve(import.meta.dirname, '../src/i18n/ms.json')
    expect(fs.existsSync(msPath)).toBe(true)
    const ms = JSON.parse(fs.readFileSync(msPath, 'utf-8')) as Record<string, unknown>

    const enLeaves = collectLeaves(en)
    const msLeaves = collectLeaves(ms)
    expect(Object.keys(msLeaves).sort()).toEqual(Object.keys(enLeaves).sort())
    for (const [key, enVal] of Object.entries(enLeaves)) {
      expect(extractPlaceholders(msLeaves[key] ?? '')).toEqual(extractPlaceholders(enVal))
    }

    server.use(
      http.get(window.location.origin + '/api/dashboard', () =>
        HttpResponse.json({
          role: 'Resident',
          view: 'RESIDENT',
          resident: {
            outstandingBalance: '120.00',
            openBills: 1,
            openComplaints: 0,
            openMaintenance: 0,
          },
          unreadNotifications: 0,
          recentActivity: [],
        }),
      ),
    )

    renderRoute('/dashboard', 'Resident', ['BILL_READ_OWN'])
    const user = userEvent.setup()
    expect(await screen.findByRole('heading', { name: 'Welcome, Amina Salleh' })).toBeVisible()

    const switchToMs = screen.getByRole('button', { name: /Bahasa Melayu|BM/i })
    await user.click(switchToMs)

    expect(await screen.findByRole('heading', { name: /Selamat datang, Amina Salleh/i })).toBeVisible()
    expect(window.localStorage.getItem('baiti.lang')).toBe('ms')
    expect(document.documentElement.lang).toBe('ms')

    const switchToEn = screen.getByRole('button', { name: /English|EN/i })
    await user.click(switchToEn)
    expect(await screen.findByRole('heading', { name: 'Welcome, Amina Salleh' })).toBeVisible()
  })

  it('displays visible accessible validation errors and kiosk actions in GuardConsolePage', async () => {
    const origin = window.location.origin
    server.use(
      http.get(origin + '/api/visitors/on-site', () =>
        HttpResponse.json({ content: [], totalElements: 0, totalPages: 0, page: 0, size: 20 }),
      ),
      http.get(origin + '/api/visitors/hosts', () =>
        HttpResponse.json([{ residentId: 'res-1', hostName: 'Amina', unitNo: '10A' }]),
      ),
    )

    renderRoute('/visitors/guard', 'Guard', [
      'VISITOR_CHECKIN',
      'VISITOR_CHECKOUT',
      'VISITOR_READ_ONSITE',
    ])
    const user = userEvent.setup()

    const checkCodeBtn = await screen.findByRole('button', { name: 'Check in with code' })
    expect(checkCodeBtn).toHaveClass('bt-guard-action')
    await user.click(checkCodeBtn)
    expect(screen.getByRole('textbox', { name: 'Approval code' })).toHaveAccessibleDescription(
      'Enter a value.',
    )

    await user.click(screen.getByRole('button', { name: 'Check in walk-in' }))
    expect(screen.getByRole('combobox', { name: 'Host resident' })).toHaveAccessibleDescription(
      'Enter a value.',
    )
    expect(screen.getByRole('textbox', { name: 'Visitor name' })).toHaveAccessibleDescription(
      'Enter a value.',
    )
  })

  it('uses SlideOverDrawer and ConfirmDialog for ComplaintCategories and ManageEventsPage', async () => {
    const origin = window.location.origin
    let eventDeleted = false
    server.use(
      http.get(origin + '/api/complaint-categories', () =>
        HttpResponse.json([{ id: 'cat-1', name: 'Drainage', description: 'Blocked drains' }]),
      ),
      http.get(origin + '/api/events', () =>
        HttpResponse.json({
          content: eventDeleted
            ? []
            : [
                {
                  id: 'ev-1',
                  title: 'Town Hall AGM',
                  startDate: '2099-12-05T09:00:00Z',
                  endDate: '2099-12-05T12:00:00Z',
                  phase: 'UPCOMING',
                },
              ],
          totalPages: 1,
        }),
      ),
      http.delete(origin + '/api/events/ev-1', () => {
        eventDeleted = true
        return new HttpResponse(null, { status: 204 })
      }),
    )

    const user = userEvent.setup()
    const first = renderRoute('/complaints/categories', 'Admin', ['COMPLAINT_CATEGORY_MANAGE'])
    await user.click(await screen.findByRole('button', { name: 'Add category' }))
    expect(await screen.findByRole('dialog', { name: 'Add category' })).toBeVisible()
    await user.keyboard('{Escape}')
    await user.click(screen.getByRole('button', { name: 'Delete Drainage' }))
    expect(await screen.findByRole('dialog', { name: 'Delete Drainage?' })).toBeVisible()
    first.unmount()

    renderRoute('/community/events/manage', 'Manager', ['EVENT_MANAGE', 'EVENT_READ'])
    await screen.findByText('Town Hall AGM')
    await user.click(screen.getByRole('button', { name: 'Delete' }))
    const dialog = await screen.findByRole('dialog', { name: /Town Hall AGM/i })
    expect(eventDeleted).toBe(false)
    await user.click(within(dialog).getByRole('button', { name: 'Delete' }))
    expect(await screen.findByText('Event deleted.')).toBeVisible()
    expect(eventDeleted).toBe(true)
  })
})
