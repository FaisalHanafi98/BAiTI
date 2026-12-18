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

const fixturePath = process.env.BAITI_P14_BROWSER_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P14 facilities book -> approve -> conflict-reject round-trip', () => {
  test.skip(!fixturePath, 'BAITI_P14_BROWSER_FIXTURE is not set')

  test('admin adds facility, resident books slot, manager approves, duplicate booking shows 409 slot taken conflict', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const blockName = `${f.prefix}-Block`
    const unit1No = `${f.prefix}-10A`
    const unit2No = `${f.prefix}-10B`
    const res1Name = `${f.prefix} Amina`
    const res1Email = `${f.prefix.toLowerCase()}-1@baiti.invalid`
    const res2Name = `${f.prefix} Budi`
    const res2Email = `${f.prefix.toLowerCase()}-2@baiti.invalid`
    const facilityName = `${f.prefix}-Clubhouse`

    const adminCtx = await browser.newContext()
    const managerCtx = await browser.newContext()
    const res1Ctx = await browser.newContext({
      viewport: { width: 375, height: 812 },
      reducedMotion: 'reduce',
    })
    const res2Ctx = await browser.newContext()
    try {
      const adminPage = await adminCtx.newPage()
      const editorForm = adminPage.locator('form.editor')
      await signIn(adminPage, f.slug, f.adminEmail, f.adminPassword)

      // Setup property + residents 1 & 2
      await adminPage.getByRole('link', { name: 'Property', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add block', exact: true }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(blockName)
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: blockName, exact: true })).toBeVisible()

      for (const u of [unit1No, unit2No]) {
        await adminPage.getByRole('button', { name: 'Add unit', exact: true }).click()
        await editorForm.getByRole('combobox', { name: 'Block' }).selectOption({ label: blockName })
        await editorForm.getByRole('textbox', { name: 'Unit number' }).fill(u)
        await editorForm.getByRole('button', { name: 'Save' }).click()
        await expect(adminPage.getByRole('cell', { name: u, exact: true })).toBeVisible()
      }

      const temps: string[] = []
      for (const [name, email] of [
        [res1Name, res1Email],
        [res2Name, res2Email],
      ]) {
        await adminPage.getByRole('link', { name: 'Users', exact: true }).click()
        await adminPage.getByRole('button', { name: 'Add user', exact: true }).click()
        await editorForm.getByRole('textbox', { name: 'Name' }).fill(name)
        await editorForm.getByRole('textbox', { name: 'Email address' }).fill(email)
        await editorForm.getByRole('combobox', { name: 'Role' }).selectOption({ label: f.residentRoleName })
        await editorForm.getByRole('button', { name: 'Create account' }).click()
        const tp = await adminPage.getByLabel('Temporary password').inputValue()
        temps.push(tp)
        await adminPage.getByRole('button', { name: 'Dismiss password' }).click()
      }

      for (const [unitNo, name, email] of [
        [unit1No, res1Name, res1Email],
        [unit2No, res2Name, res2Email],
      ]) {
        await adminPage.getByRole('link', { name: 'Residents', exact: true }).click()
        await adminPage.getByRole('button', { name: 'Add resident', exact: true }).click()
        await editorForm.getByRole('combobox', { name: 'Unit' }).selectOption({ label: `${blockName} — ${unitNo}` })
        await editorForm
          .getByRole('combobox', { name: 'Portal account (optional)' })
          .selectOption({ label: `${name} (${email})` })
        await editorForm.getByRole('textbox', { name: 'Name' }).fill(name)
        await editorForm.getByRole('button', { name: 'Save' }).click()
        await expect(adminPage.getByRole('status').filter({ hasText: 'Resident saved.' })).toBeVisible()
      }

      // Admin adds facility
      await adminPage.getByRole('link', { name: 'Facilities', exact: true }).click()
      await adminPage.getByRole('button', { name: 'Add facility', exact: true }).click()
      await editorForm.getByRole('textbox', { name: 'Name' }).fill(facilityName)
      await editorForm.getByRole('textbox', { name: 'Location' }).fill('Level 2')
      await editorForm.getByRole('button', { name: 'Save' }).click()
      await expect(adminPage.getByRole('cell', { name: facilityName, exact: true })).toBeVisible()

      // Onboard Resident 1 & Resident 2
      const res1Page = await res1Ctx.newPage()
      await signIn(res1Page, f.slug, res1Email, temps[0])
      await res1Page.getByLabel(/current password/i).fill(temps[0])
      await res1Page.getByLabel(/^new password/i).fill(f.residentPassword)
      await res1Page.getByLabel(/confirm/i).fill(f.residentPassword)
      await res1Page.locator('form button:not(.secondary)').first().click()
      await expect(res1Page.getByRole('status').filter({ hasText: /password/i })).toBeVisible()
      await signIn(res1Page, f.slug, res1Email, f.residentPassword)

      const res2Page = await res2Ctx.newPage()
      await signIn(res2Page, f.slug, res2Email, temps[1])
      await res2Page.getByLabel(/current password/i).fill(temps[1])
      await res2Page.getByLabel(/^new password/i).fill(f.residentPassword)
      await res2Page.getByLabel(/confirm/i).fill(f.residentPassword)
      await res2Page.locator('form button:not(.secondary)').first().click()
      await expect(res2Page.getByRole('status').filter({ hasText: /password/i })).toBeVisible()
      await signIn(res2Page, f.slug, res2Email, f.residentPassword)

      // Resident 1 books slot 10:00-12:00 on tomorrow's default date
      await res1Page.getByRole('button', { name: 'More', exact: true }).click()
      await res1Page
        .getByRole('dialog', { name: 'More' })
        .getByRole('link', { name: 'Book facility', exact: true })
        .click()
      await res1Page.getByRole('combobox', { name: 'Facility' }).selectOption({ label: `${facilityName} (Available)` })
      await res1Page.getByRole('combobox', { name: 'Time slot' }).selectOption('10:00-12:00')
      await res1Page.getByRole('button', { name: 'Submit booking', exact: true }).click()
      const myRow = res1Page.locator('tr', { hasText: facilityName })
      await expect(myRow).toContainText('10:00-12:00')
      await expect(myRow).toContainText('Pending')

      const overflow = await res1Page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      // Manager approves booking
      const managerPage = await managerCtx.newPage()
      await signIn(managerPage, f.slug, f.managerEmail, f.managerPassword)
      await managerPage.getByRole('link', { name: 'Booking approvals', exact: true }).click()
      const appRow = managerPage.locator('tr', { hasText: facilityName })
      await expect(appRow).toContainText('Pending')
      await appRow.getByRole('button', { name: 'Approve', exact: true }).click()
      await expect(appRow).toContainText('Approved')

      // Resident 2 attempts to book same slot -> rejected with 409 SLOT_TAKEN UI message
      await res2Page.getByRole('link', { name: 'Book facility', exact: true }).click()
      await res2Page.getByRole('combobox', { name: 'Facility' }).selectOption({ label: `${facilityName} (Available)` })
      await res2Page.getByRole('combobox', { name: 'Time slot' }).selectOption('10:00-12:00')
      await res2Page.getByRole('button', { name: 'Submit booking', exact: true }).click()
      await expect(res2Page.getByRole('alert')).toContainText(/already reserved/i)

      // Resident 1 reloads My bookings and confirms Approved
      await res1Page.reload()
      await expect(res1Page.locator('tr', { hasText: facilityName })).toContainText('Approved')
    } finally {
      await adminCtx.close()
      await managerCtx.close()
      await res1Ctx.close()
      await res2Ctx.close()
    }
  })
})
