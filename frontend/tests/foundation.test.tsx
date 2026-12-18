import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../src/i18n'
import { formatMoney } from '../src/finance/money'
import { formatDate, formatDateTime } from '../src/lib/dates'
import { MotionProvider } from '../src/components/motion/MotionProvider'
import {
  Callout,
  CardList,
  ConfirmDialog,
  DataTable,
  EmptyState,
  ErrorBoundary,
  FormField,
  MoneyInput,
  MoneyText,
  PageHeader,
  Pagination,
  Skeleton,
  SlideOverDrawer,
  StatusBadge,
  SurfaceCard,
} from '../src/components/ui'

describe('foundation money and date utilities', () => {
  it('formats decimal strings and numeric contract values without float drift', () => {
    expect(formatMoney('250.00')).toBe('RM 250.00')
    expect(formatMoney('1234567.5')).toBe('RM 1,234,567.50')
    expect(formatMoney('-45.25')).toBe('-RM 45.25')
    expect(formatMoney(200, 'MYR')).toBe('MYR 200.00')
    expect(formatMoney('19.99', 'MYR')).toBe('MYR 19.99')
    expect(formatMoney(null, 'MYR')).toBe('MYR 0.00')
  })

  it('formats UTC timestamps in Asia/Kuala_Lumpur consistently', () => {
    expect(formatDateTime('2026-11-28T00:30:00Z')).toContain('28 Nov 2026')
    expect(formatDateTime('2026-11-28T00:30:00Z')).toMatch(/8:30\s*am/i)
    expect(formatDate('2026-11-28T17:00:00Z')).toContain('29 Nov 2026')
    expect(formatDateTime(undefined)).toBe('—')
  })
})

describe('UI foundation primitives', () => {
  it('renders SurfaceCard, PageHeader, StatusBadge, Callout, MoneyText and Pagination', async () => {
    const onPageChange = vi.fn()
    const user = userEvent.setup()
    render(
      <MotionProvider>
        <SurfaceCard>
          <PageHeader eyebrow="Finance" title="Bills" subtitle="Monthly dues" actions={<button type="button">{'Issue bill'}</button>} />
          <StatusBadge tone="positive" label="Paid" legacyStatus="OCCUPIED" />
          <Callout tone="warning" title="Heads up">
            {'Check connection before retrying.'}
          </Callout>
          <MoneyText value="1500.5" />
          <Pagination page={0} totalPages={3} onPageChange={onPageChange} />
        </SurfaceCard>
      </MotionProvider>,
    )

    expect(screen.getByRole('heading', { name: 'Bills' })).toBeVisible()
    expect(screen.getByText('Paid')).toHaveAttribute('data-status', 'OCCUPIED')
    expect(screen.getByRole('status')).toHaveTextContent('Check connection before retrying.')
    expect(screen.getByText('RM 1,500.50')).toHaveClass('money')
    expect(screen.getByText('Page 1 of 3')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(onPageChange).toHaveBeenCalledWith(1)
  })

  it('wires FormField and MoneyInput with accessible hints and errors', () => {
    render(
      <FormField id="amount" label="Amount (RM)" hint="Up to two decimal places" error="Enter a valid amount.">
        {({ inputProps }) => <MoneyInput {...inputProps} defaultValue="250.00" />}
      </FormField>,
    )

    const input = screen.getByRole('textbox', { name: 'Amount (RM)' })
    expect(input).toHaveAttribute('inputmode', 'decimal')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Up to two decimal places Enter a valid amount.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid amount.')
  })

  it('renders DataTable, CardList, Skeleton, EmptyState and catches subtree errors in ErrorBoundary', () => {
    const columns = [
      { key: 'name', header: 'Name', cell: (row: { id: string; name: string }) => row.name },
    ]
    function Boom(): never {
      throw new Error('boom')
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    try {
      render(
        <>
          <DataTable
            ariaLabel="Sample table"
            items={[{ id: '1', name: 'Jalan 1' }]}
            columns={columns}
            getKey={(r) => r.id}
            empty={<EmptyState title="No items" />}
          />
          <CardList<{ id: string; name: string }>
            ariaLabel="Sample cards"
            items={[]}
            getKey={(r) => r.id}
            renderCard={(r) => <div>{r.name}</div>}
            empty={<EmptyState title="No cards yet" />}
          />
          <Skeleton lines={2} />
          <ErrorBoundary>
            <Boom />
          </ErrorBoundary>
        </>,
      )

      expect(within(screen.getByRole('table', { name: 'Sample table' })).getByRole('cell', { name: 'Jalan 1' })).toBeVisible()
      expect(screen.getByText('No cards yet')).toBeVisible()
      expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong displaying this section.')
    } finally {
      spy.mockRestore()
    }
  })

  it('manages focus containment, Escape dismissal, and trigger focus return in ConfirmDialog and SlideOverDrawer', async () => {
    function Harness() {
      const { t } = useTranslation()
      const [confirmOpen, setConfirmOpen] = useState(false)
      const [drawerOpen, setDrawerOpen] = useState(false)
      const confirmTrigger = useRef<HTMLButtonElement>(null)
      const drawerTrigger = useRef<HTMLButtonElement>(null)
      return (
        <MotionProvider>
          <button ref={confirmTrigger} type="button" onClick={() => setConfirmOpen(true)}>
            {t('remove')}
          </button>
          <button ref={drawerTrigger} type="button" onClick={() => setDrawerOpen(true)}>
            {t('edit')}
          </button>
          <ConfirmDialog
            open={confirmOpen}
            title="Delete item?"
            description="This action cannot be undone."
            confirmLabel={t('remove')}
            tone="danger"
            onCancel={() => setConfirmOpen(false)}
            onConfirm={() => setConfirmOpen(false)}
          />
          <SlideOverDrawer
            open={drawerOpen}
            title="Record payment"
            onClose={() => setDrawerOpen(false)}
          >
            <button type="button">{t('save')}</button>
          </SlideOverDrawer>
        </MotionProvider>
      )
    }

    const user = userEvent.setup()
    render(<Harness />)

    const openConfirm = screen.getByRole('button', { name: 'Delete' })
    await user.click(openConfirm)
    const dialog = screen.getByRole('dialog', { name: 'Delete item?' })
    expect(dialog).toBeVisible()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Delete item?' })).toBeNull())
    expect(openConfirm).toHaveFocus()

    const openDrawer = screen.getByRole('button', { name: 'Edit' })
    await user.click(openDrawer)
    expect(screen.getByRole('dialog', { name: 'Record payment' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Close' })).toBeVisible()
    await user.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Record payment' })).toBeNull())
    expect(openDrawer).toHaveFocus()
  })
})
