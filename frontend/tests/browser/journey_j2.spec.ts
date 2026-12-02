import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  adminEmail: string
  adminPassword: string
  residentRoleName: string
  residentPassword: string
}

const fixturePath = process.env.BAITI_J2_BROWSER_FIXTURE
const pngBytes = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
  0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
  0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0x15, 0xc4, 0x89,
])

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('Journey J2 finance lifecycle', () => {
  test.skip(!fixturePath, 'BAITI_J2_BROWSER_FIXTURE is not set')

  test('admin issues bill, resident inspects my-bills, admin records payment with proof, resident downloads proof', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const blockName = `${f.prefix}-Block`
    const unitNo = `${f.prefix}-10A`
    const unitLabel = `${blockName} — ${unitNo}`
    const methodName = `${f.prefix}-DuitNow`
    const residentName = `${f.prefix} Amina`
    const residentEmail = `${f.prefix.toLowerCase()}@baiti.invalid`

    const adminCtx = await browser.newContext()
    const residentCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      reducedMotion: 'reduce',
    })
    try {
      const adminPage = await adminCtx.newPage()
      const editorForm = adminPage.locator('form.editor')
      await signIn(adminPage, f.slug, f.adminEmail, f.adminPassword)
      await expect(adminPage.getByRole('link', { name: 'Property' })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Payment methods' }).click()
      await adminPage.getByRole('button', { name: 'Add payment method' }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(methodName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: methodName, exact: true })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Property' }).click()
      await adminPage.getByRole('button', { name: 'Add block' }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(blockName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: blockName, exact: true })).toBeVisible()

      await adminPage.getByRole('button', { name: 'Add unit' }).click()
      await editorForm.getByRole('combobox', { name: 'Block' }).selectOption({ label: blockName })
      await editorForm.getByRole('textbox', { name: 'Unit number' }).fill(unitNo)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: unitNo, exact: true })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Users' }).click()
      await adminPage.getByRole('button', { name: 'Add user' }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(residentName)
      await editorForm.getByRole('textbox', { name: 'Email address' }).fill(residentEmail)
      await editorForm.getByRole('combobox', { name: 'Role' }).selectOption({ label: f.residentRoleName })
      await editorForm.getByRole('button', { name: 'Create account' }).click()
      const tempPassword = await adminPage.getByLabel('Temporary password').inputValue()
      expect(tempPassword.length).toBeGreaterThanOrEqual(12)
      await adminPage.getByRole('button', { name: 'Dismiss password' }).click()

      await adminPage.getByRole('link', { name: 'Residents' }).click()
      await adminPage.getByRole('button', { name: 'Add resident' }).click()
      await editorForm.getByRole('combobox', { name: 'Unit' }).selectOption({ label: unitLabel })
      await editorForm
        .getByRole('combobox', { name: 'Portal account (optional)' })
        .selectOption({ label: `${residentName} (${residentEmail})` })
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(residentName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('status').filter({ hasText: 'Resident saved.' })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Bills', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Issue bill', exact: true }).click()
      await editorForm.getByRole('combobox', { name: 'Unit' }).selectOption({ label: unitLabel })
      await editorForm.getByLabel('Billing month').fill('2026-11')
      await editorForm.getByRole('textbox', { name: 'Amount (RM)' }).fill('250.00')
      await editorForm.getByLabel('Due date').fill('2026-11-15')
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('status').filter({ hasText: 'Bill issued.' })).toBeVisible()
      const billRow = adminPage.locator('tr', { hasText: unitLabel })
      await expect(billRow).toContainText('RM 250.00')
      await expect(billRow).toContainText('Unpaid')

      const residentPage = await residentCtx.newPage()
      await signIn(residentPage, f.slug, residentEmail, tempPassword)
      await residentPage.getByLabel(/current password/i).fill(tempPassword)
      await residentPage.getByLabel(/^new password/i).fill(f.residentPassword)
      await residentPage.getByLabel(/confirm/i).fill(f.residentPassword)
      await residentPage.locator('form button:not(.secondary)').first().click()
      await expect(residentPage.getByRole('status').filter({ hasText: /password/i })).toBeVisible()
      await signIn(residentPage, f.slug, residentEmail, f.residentPassword)

      await residentPage.getByRole('link', { name: 'My bills', exact: true }).click()
      await expect(residentPage.getByRole('heading', { name: 'My bills' })).toBeVisible()
      const myBillRow = residentPage.locator('tr', { hasText: unitLabel })
      await expect(myBillRow).toContainText('RM 250.00')
      await expect(myBillRow).toContainText('Unpaid')
      const overflow = await residentPage.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(1)

      await adminPage.getByRole('button', { name: `Record payment for ${unitLabel}` }).click()
      await editorForm.getByRole('combobox', { name: 'Resident' }).selectOption({ label: residentName })
      await editorForm.getByRole('combobox', { name: 'Payment method' }).selectOption({ label: methodName })
      await editorForm.getByRole('textbox', { name: 'Amount paid (RM)' }).fill('250.00')
      await editorForm.getByRole('textbox', { name: 'Receipt number' }).fill(`${f.prefix}-RCPT-1`)
      await editorForm
        .getByLabel('Proof of payment (JPG, PNG, or PDF)')
        .setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: pngBytes })
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('status').filter({ hasText: 'Payment recorded.' })).toBeVisible()
      await expect(billRow).toContainText('Paid')

      await residentPage.reload()
      await expect(residentPage.getByRole('heading', { name: 'My bills' })).toBeVisible()
      await expect(residentPage.locator('tr', { hasText: unitLabel })).toContainText('Paid')
      await residentPage.locator('tr', { hasText: unitLabel }).getByRole('button', { name: 'View payments', exact: true }).click()
      const [download] = await Promise.all([
        residentPage.waitForEvent('download'),
        residentPage.getByRole('button', { name: 'Download proof', exact: true }).click(),
      ])
      expect(download.suggestedFilename()).toMatch(/\.png$/)
      expect(await download.path()).toBeTruthy()
    } finally {
      await adminCtx.close()
      await residentCtx.close()
    }
  })
})
