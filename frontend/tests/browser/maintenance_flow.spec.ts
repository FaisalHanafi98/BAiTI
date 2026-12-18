import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  adminEmail: string
  adminPassword: string
  managerEmail: string
  managerPassword: string
  residentRoleName: string
  residentPassword: string
}

const fixturePath = process.env.BAITI_P12_BROWSER_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P12 maintenance round-trip', () => {
  test.skip(!fixturePath, 'BAITI_P12_BROWSER_FIXTURE is not set')

  test('resident raises request, manager approves starts and completes, resident confirms completed', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const blockName = `${f.prefix}-Block`
    const unitNo = `${f.prefix}-10A`
    const unitLabel = `${blockName} — ${unitNo}`
    const residentName = `${f.prefix} Amina`
    const residentEmail = `${f.prefix.toLowerCase()}@baiti.invalid`
    const description = `${f.prefix}-RoofLeak`

    const adminCtx = await browser.newContext()
    const managerCtx = await browser.newContext()
    const residentCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      reducedMotion: 'reduce',
    })
    try {
      const adminPage = await adminCtx.newPage()
      const editorForm = adminPage.locator('form.editor')
      await signIn(adminPage, f.slug, f.adminEmail, f.adminPassword)
      await expect(adminPage.getByRole('link', { name: 'Property', exact: true })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Property', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add block', exact: true }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(blockName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: blockName, exact: true })).toBeVisible()

      await adminPage.getByRole('button', { name: 'Add unit', exact: true }).click()
      await editorForm.getByRole('combobox', { name: 'Block' }).selectOption({ label: blockName })
      await editorForm.getByRole('textbox', { name: 'Unit number' }).fill(unitNo)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: unitNo, exact: true })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Users', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add user', exact: true }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(residentName)
      await editorForm.getByRole('textbox', { name: 'Email address' }).fill(residentEmail)
      await editorForm.getByRole('combobox', { name: 'Role' }).selectOption({ label: f.residentRoleName })
      await editorForm.getByRole('button', { name: 'Create account' }).click()
      const tempPassword = await adminPage.getByLabel('Temporary password').inputValue()
      expect(tempPassword.length).toBeGreaterThanOrEqual(12)
      await adminPage.getByRole('button', { name: 'Dismiss password' }).click()

      await adminPage.getByRole('link', { name: 'Residents', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add resident', exact: true }).click()
      await editorForm.getByRole('combobox', { name: 'Unit' }).selectOption({ label: unitLabel })
      await editorForm
        .getByRole('combobox', { name: 'Portal account (optional)' })
        .selectOption({ label: `${residentName} (${residentEmail})` })
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(residentName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('status').filter({ hasText: 'Resident saved.' })).toBeVisible()

      const residentPage = await residentCtx.newPage()
      await signIn(residentPage, f.slug, residentEmail, tempPassword)
      await residentPage.getByLabel(/current password/i).fill(tempPassword)
      await residentPage.getByLabel(/^new password/i).fill(f.residentPassword)
      await residentPage.getByLabel(/confirm/i).fill(f.residentPassword)
      await residentPage.locator('form button:not(.secondary)').first().click()
      await expect(residentPage.getByRole('status').filter({ hasText: /password/i })).toBeVisible()
      await signIn(residentPage, f.slug, residentEmail, f.residentPassword)

      await residentPage.getByRole('button', { name: 'More', exact: true }).click()
      await residentPage
        .getByRole('dialog', { name: 'More' })
        .getByRole('link', { name: 'My requests', exact: true })
        .click()
      await residentPage.getByRole('button', { name: 'Raise request', exact: true }).click()
      await residentPage.getByRole('combobox', { name: 'Priority' }).selectOption('HIGH')
      await residentPage.getByRole('textbox', { name: 'Issue description' }).fill(description)
      await residentPage.getByRole('button', { name: 'Raise request', exact: true }).click()
      await expect(residentPage.getByText(description)).toBeVisible()
      await expect(residentPage.locator('.card .status').first()).toHaveText('Pending')
      const overflow = await residentPage.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      const managerPage = await managerCtx.newPage()
      await signIn(managerPage, f.slug, f.managerEmail, f.managerPassword)
      await managerPage.getByRole('link', { name: 'Maintenance', exact: true }).click()
      await managerPage.getByLabel('Filter by priority').selectOption('HIGH')
      await managerPage.getByLabel('Filter by block').selectOption({ label: blockName })
      const queueRow = managerPage.locator('tr', { hasText: description })
      await expect(queueRow).toContainText('High')
      await expect(queueRow).toContainText('Pending')
      await queueRow.getByRole('button', { name: 'View details', exact: true }).click()

      await managerPage.getByRole('button', { name: 'Approve request', exact: true }).click()
      await expect(managerPage.locator('.card .status').first()).toHaveText('Approved')
      await managerPage.getByRole('button', { name: 'Start work', exact: true }).click()
      await expect(managerPage.locator('.card .status').first()).toHaveText('In progress')
      await managerPage.getByRole('textbox', { name: 'Update message' }).fill('Leak sealed cleanly')
      await managerPage.getByRole('button', { name: 'Mark completed', exact: true }).click()
      await expect(managerPage.locator('.card .status').first()).toHaveText('Completed')

      await residentPage.reload()
      await expect(residentPage.locator('.card .status').first()).toHaveText('Completed')
      await expect(residentPage.getByText('High')).toBeVisible()
    } finally {
      await adminCtx.close()
      await managerCtx.close()
      await residentCtx.close()
    }
  })
})
