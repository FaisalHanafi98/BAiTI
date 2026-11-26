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

const fixturePath = process.env.BAITI_J3_BROWSER_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('Journey J3 complaint round-trip', () => {
  test.skip(!fixturePath, 'BAITI_J3_BROWSER_FIXTURE is not set')

  test('resident submits complaint, manager triages and resolves, resident confirms closed with full trail', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const categoryName = `${f.prefix}-Drainage`
    const blockName = `${f.prefix}-Block`
    const unitNo = `${f.prefix}-10A`
    const unitLabel = `${blockName} — ${unitNo}`
    const residentName = `${f.prefix} Amina`
    const residentEmail = `${f.prefix.toLowerCase()}@baiti.invalid`
    const title = `${f.prefix}-WaterPonding`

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
      await expect(adminPage.getByRole('link', { name: 'Property' })).toBeVisible()

      await adminPage.getByRole('link', { name: 'Complaint categories', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add category', exact: true }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(categoryName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: categoryName, exact: true })).toBeVisible()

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

      await residentPage.getByRole('link', { name: 'My complaints', exact: true }).click()
      await residentPage.getByRole('button', { name: 'Submit complaint', exact: true }).click()
      await residentPage.getByRole('combobox', { name: 'Category' }).selectOption({ label: categoryName })
      await residentPage.getByRole('textbox', { name: 'Title' }).fill(title)
      await residentPage.getByRole('textbox', { name: 'Details' }).fill('Stagnant water near drain')
      await residentPage.getByRole('button', { name: 'Submit complaint', exact: true }).click()
      await expect(residentPage.getByRole('heading', { name: title })).toBeVisible()
      await expect(residentPage.locator('.trail li')).toHaveCount(1)
      const overflow = await residentPage.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      const managerPage = await managerCtx.newPage()
      await signIn(managerPage, f.slug, f.managerEmail, f.managerPassword)
      await managerPage.getByRole('link', { name: 'Complaints', exact: true }).click()
      await managerPage.getByLabel('Filter by status').selectOption('OPEN')
      const queueRow = managerPage.locator('tr', { hasText: title })
      await expect(queueRow).toContainText('Open')
      await queueRow.getByRole('button', { name: 'View details', exact: true }).click()
      await expect(managerPage.getByRole('heading', { name: title })).toBeVisible()

      await managerPage.getByRole('button', { name: 'Start work', exact: true }).click()
      await expect(managerPage.locator('.trail li')).toHaveCount(2)
      await managerPage.getByRole('textbox', { name: 'Update message' }).fill('Cleared blocked culvert')
      await managerPage.getByRole('button', { name: 'Mark resolved', exact: true }).click()
      await expect(managerPage.locator('.trail li')).toHaveCount(3)
      await expect(managerPage.getByText('Cleared blocked culvert')).toBeVisible()

      await residentPage.reload()
      await expect(residentPage.getByRole('heading', { name: title })).toBeVisible()
      await expect(residentPage.locator('.trail li')).toHaveCount(3)
      await residentPage.getByRole('button', { name: 'Confirm closed', exact: true }).click()
      await expect(residentPage.locator('.trail li')).toHaveCount(4)
      await expect(residentPage.locator('.card .status').first()).toHaveText('Closed')
    } finally {
      await adminCtx.close()
      await managerCtx.close()
      await residentCtx.close()
    }
  })
})
