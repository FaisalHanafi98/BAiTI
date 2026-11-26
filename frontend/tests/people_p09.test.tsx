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

it('manages custom roles and updates role permission assignments', async () => {
  const origin = window.location.origin
  let customPermissions = ['UNIT_READ_ALL']
  let deleted = false
  server.use(
    http.get(origin + '/api/roles', () =>
      HttpResponse.json({
        content: [
          { id: 'role-sys', name: 'Admin', description: 'System admin', system: true },
          ...(deleted ? [] : [{ id: 'role-custom', name: 'Committee', description: 'Custom role', system: false }]),
        ],
        totalPages: 1,
      }),
    ),
    http.get(origin + '/api/roles/permissions', () =>
      HttpResponse.json([
        { id: 'p1', code: 'UNIT_READ_ALL', module: 'property', description: 'Read units' },
        { id: 'p2', code: 'RESIDENT_READ_ALL', module: 'people', description: 'Read residents' },
      ]),
    ),
    http.get(origin + '/api/roles/role-custom', () =>
      HttpResponse.json({ id: 'role-custom', name: 'Committee', description: 'Custom role', system: false, permissions: customPermissions }),
    ),
    http.put(origin + '/api/roles/role-custom/permissions', async ({ request }) => {
      const body = (await request.json()) as { permissions: string[] }
      customPermissions = body.permissions
      return HttpResponse.json({ id: 'role-custom', name: 'Committee', description: 'Custom role', system: false, permissions: customPermissions })
    }),
    http.post(origin + '/api/roles', async ({ request }) => {
      const body = (await request.json()) as { name: string; permissions: string[] }
      expect(body.name).toBe('Treasury')
      return HttpResponse.json({ id: 'role-new', name: body.name, description: null, system: false, permissions: body.permissions }, { status: 201 })
    }),
    http.delete(origin + '/api/roles/role-custom', () => {
      deleted = true
      return new HttpResponse(null, { status: 204 })
    }),
  )
  renderRoute('/people/roles', 'Admin', ['ROLE_MANAGE'])
  const user = userEvent.setup()
  await screen.findByRole('cell', { name: 'Committee' })
  expect(screen.queryByRole('button', { name: 'Delete Admin' })).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Edit permissions for Committee' }))
  const residentCheckbox = await screen.findByRole('checkbox', { name: /RESIDENT_READ_ALL/ })
  expect(residentCheckbox).not.toBeChecked()
  await user.click(residentCheckbox)
  await user.click(screen.getByRole('button', { name: 'Save permissions' }))
  expect(await screen.findByText('Role permissions updated.')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Delete Committee' }))
  await user.click(screen.getByRole('button', { name: 'Delete' }))
  expect(screen.queryByRole('cell', { name: 'Committee' })).toBeNull()
})

it('registers residents, handles active-user conflict, and moves out with unit reload', async () => {
  const origin = window.location.origin
  let movedOut = false
  server.use(
    http.get(origin + '/api/units', () =>
      HttpResponse.json({ content: [{ id: 'unit-1', blockName: 'Block A', unitNo: '101', status: 'VACANT' }], totalPages: 1 }),
    ),
    http.get(origin + '/api/users', () =>
      HttpResponse.json({ content: [{ id: 'user-1', name: 'Amina', email: 'amina@example.invalid', status: 'ACTIVE' }], totalPages: 1 }),
    ),
    http.get(origin + '/api/residents', () =>
      HttpResponse.json({
        content: [
          {
            id: 'res-1',
            unitId: 'unit-1',
            unitNo: '101',
            blockName: 'Block A',
            userId: 'user-1',
            name: 'Amina',
            phone: '012-1111111',
            email: 'amina@example.invalid',
            residentType: 'OWNER',
            status: movedOut ? 'MOVED_OUT' : 'ACTIVE',
          },
        ],
        totalPages: 1,
      }),
    ),
    http.post(origin + '/api/residents', async () =>
      HttpResponse.json({ errors: [{ field: 'userId', message: 'This user already has an active residency' }] }, { status: 409 }),
    ),
    http.post(origin + '/api/residents/res-1/move-out', () => {
      movedOut = true
      return HttpResponse.json({ id: 'res-1', status: 'MOVED_OUT' })
    }),
  )
  renderRoute('/people/residents', 'Admin', ['RESIDENT_READ_ALL', 'RESIDENT_MANAGE', 'UNIT_READ_ALL', 'USER_MANAGE'])
  const user = userEvent.setup()
  await screen.findByRole('cell', { name: 'Amina' })
  await user.click(screen.getByRole('button', { name: 'Add resident' }))
  await user.selectOptions(screen.getByRole('combobox', { name: 'Unit' }), 'unit-1')
  await user.selectOptions(screen.getByRole('combobox', { name: 'Portal account (optional)' }), 'user-1')
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Budi')
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('This portal account already has an active residency.')
  await user.click(screen.getByRole('button', { name: 'Cancel' }))
  await user.click(screen.getByRole('button', { name: 'Move out Amina' }))
  await user.click(screen.getByRole('button', { name: 'Confirm move-out' }))
  expect(await screen.findByRole('cell', { name: 'Moved out' })).toBeVisible()
})

it('renders only name and unit number to Guards on Residents view', async () => {
  const origin = window.location.origin
  server.use(
    http.get(origin + '/api/residents', ({ request }) => {
      expect(new URL(request.url).searchParams.has('status')).toBe(false)
      return HttpResponse.json({ content: [{ name: 'Amina', unitNo: '101' }], totalPages: 1 })
    }),
  )
  renderRoute('/people/residents', 'Guard', ['RESIDENT_READ_ALL'])
  expect(await screen.findByRole('cell', { name: 'Amina' })).toBeVisible()
  expect(screen.getByRole('cell', { name: '101' })).toBeVisible()
  expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Name', 'Unit number'])
  expect(screen.queryByRole('button', { name: 'Add resident' })).toBeNull()
})

it('lets a resident view their unit and manage own family members with Escape focus return', async () => {
  const origin = window.location.origin
  const members: Array<{ id: string; residentId: string; name: string; relationship?: string; age?: number; contactNo?: string }> = []
  server.use(
    http.get(origin + '/api/residents/me', () =>
      HttpResponse.json({
        id: 'res-own',
        unitId: 'unit-1',
        unitNo: '22A',
        blockName: 'Jalan Kenari',
        userId: 'actor-1',
        name: 'Amina',
        residentType: 'OWNER',
        status: 'ACTIVE',
      }),
    ),
    http.get(origin + '/api/residents/res-own/family-members', () => HttpResponse.json(members)),
    http.post(origin + '/api/residents/res-own/family-members', async ({ request }) => {
      const body = (await request.json()) as { name: string; relationship?: string; age?: number }
      const item = { id: 'fam-1', residentId: 'res-own', ...body }
      members.push(item)
      return HttpResponse.json(item, { status: 201 })
    }),
    http.delete(origin + '/api/residents/res-own/family-members/fam-1', () => {
      members.length = 0
      return new HttpResponse(null, { status: 204 })
    }),
  )
  renderRoute('/people/family', 'Resident', ['FAMILY_MANAGE_OWN'])
  const user = userEvent.setup()
  expect(await screen.findByText(/Jalan Kenari/)).toBeVisible()
  expect(screen.getByText(/22A/)).toBeVisible()
  const addBtn = screen.getByRole('button', { name: 'Add family member' })
  await user.click(addBtn)
  await user.keyboard('{Escape}')
  expect(addBtn).toHaveFocus()
  await user.click(addBtn)
  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Hana')
  await user.type(screen.getByRole('textbox', { name: 'Relationship' }), 'Daughter')
  await user.click(screen.getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('cell', { name: 'Hana' })).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Delete Hana' }))
  await user.click(screen.getByRole('button', { name: 'Delete' }))
  expect(screen.queryByRole('cell', { name: 'Hana' })).toBeNull()
})
