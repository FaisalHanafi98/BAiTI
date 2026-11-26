import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  adminEmail: string
  initialPassword: string
  prefix: string
  adminRoleName: string
  residentRoleName: string
}

async function signIn(page: Page, email: string, password: string) {
  await page.getByLabel('Community code').fill('baiti-foundation-a')
  await page.getByLabel('Email address').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Sign in', exact: true }).click()
}

test('J1 end-to-end: property, user, resident registration, auto-occupancy, household, and move-out', async ({
  page,
  browser,
}) => {
  const path = process.env.BAITI_J1_BROWSER_FIXTURE
  if (!path) throw new Error('Provide BAITI_J1_BROWSER_FIXTURE')
  const fixture = JSON.parse(readFileSync(path, 'utf8')) as Fixture
  const replacement = 'Synthetic-J1-' + randomUUID()

  await page.goto('/login')
  await signIn(page, fixture.adminEmail, fixture.initialPassword)
  await expect(page).toHaveURL(/\/password$/)
  await page.getByLabel('Current password', { exact: true }).fill(fixture.initialPassword)
  await page.getByLabel('New password', { exact: true }).fill(replacement)
  await page.getByLabel('Confirm new password', { exact: true }).fill(replacement)
  await page.getByRole('button', { name: 'Change password' }).click()
  await expect(page).toHaveURL(/\/login$/)
  await signIn(page, fixture.adminEmail, replacement)
  await expect(page.getByRole('heading', { name: /Welcome,/ })).toBeVisible()

  await page.getByRole('link', { name: 'Property', exact: true }).click()
  const blockName = fixture.prefix + ' Block'
  const unitNo = '18A'
  await page.getByRole('button', { name: 'Add block', exact: true }).click()
  await page.getByLabel('Name', { exact: true }).fill(blockName)
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByRole('cell', { name: blockName, exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Add unit', exact: true }).click()
  const unitForm = page.locator('form')
  await unitForm.getByRole('combobox', { name: 'Block', exact: true }).selectOption({ label: blockName })
  await unitForm.getByRole('textbox', { name: 'Unit number' }).fill(unitNo)
  await unitForm.getByRole('button', { name: 'Save', exact: true }).click()
  const unitRow = page.getByRole('row').filter({ has: page.getByRole('cell', { name: unitNo, exact: true }) })
  await expect(unitRow.getByText('Vacant')).toBeVisible()

  await page.getByRole('link', { name: 'Users', exact: true }).click()
  const residentEmail = 'j1-resident-' + randomUUID() + '@example.invalid'
  const residentName = fixture.prefix + ' Resident'
  await page.getByRole('button', { name: 'Add user', exact: true }).click()
  await page.getByLabel('Name', { exact: true }).fill(residentName)
  await page.getByLabel('Email address', { exact: true }).fill(residentEmail)
  await page.getByRole('combobox', { name: 'Role', exact: true }).selectOption({ label: fixture.residentRoleName })
  await page.getByRole('button', { name: 'Create account' }).click()
  const resTempPassword = await page.getByLabel('Temporary password').inputValue()
  await page.getByRole('button', { name: 'Dismiss password' }).click()

  await page.getByRole('link', { name: 'Residents', exact: true }).click()
  await page.getByRole('button', { name: 'Add resident', exact: true }).click()
  await page.getByRole('combobox', { name: 'Unit', exact: true }).selectOption({ label: `${blockName} — ${unitNo}` })
  await page
    .getByRole('combobox', { name: 'Portal account (optional)', exact: true })
    .selectOption({ label: `${residentName} (${residentEmail})` })
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill(residentName)
  await page.getByRole('button', { name: 'Save', exact: true }).click()
  await expect(page.getByText('Resident saved.')).toBeVisible()

  await page.getByRole('link', { name: 'Property', exact: true }).click()
  await expect(unitRow.getByText('Occupied')).toBeVisible()

  const other = await browser.newContext()
  try {
    const residentPage = await other.newPage()
    await residentPage.goto('http://localhost:5173/login')
    await signIn(residentPage, residentEmail, resTempPassword)
    await expect(residentPage).toHaveURL(/\/password$/)
    await residentPage.getByLabel('Current password', { exact: true }).fill(resTempPassword)
    await residentPage.getByLabel('New password', { exact: true }).fill(replacement)
    await residentPage.getByLabel('Confirm new password', { exact: true }).fill(replacement)
    await residentPage.getByRole('button', { name: 'Change password' }).click()
    await expect(residentPage).toHaveURL(/\/login$/)
    await signIn(residentPage, residentEmail, replacement)
    await residentPage.getByRole('link', { name: 'My household', exact: true }).click()
    await expect(residentPage.getByText(blockName)).toBeVisible()
    await expect(residentPage.getByText(unitNo)).toBeVisible()

    await residentPage.getByRole('button', { name: 'Add family member', exact: true }).click()
    await residentPage.getByRole('textbox', { name: 'Name', exact: true }).fill(fixture.prefix + ' Child')
    await residentPage.getByRole('textbox', { name: 'Relationship', exact: true }).fill('Child')
    await residentPage.getByRole('button', { name: 'Save', exact: true }).click()
    await expect(residentPage.getByRole('cell', { name: fixture.prefix + ' Child', exact: true })).toBeVisible()

    await residentPage.setViewportSize({ width: 375, height: 812 })
    await residentPage.emulateMedia({ reducedMotion: 'reduce' })
    expect(await residentPage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

    await page.getByRole('link', { name: 'Residents', exact: true }).click()
    await page.getByRole('button', { name: 'Move out ' + residentName, exact: true }).click()
    await page.getByRole('button', { name: 'Confirm move-out', exact: true }).click()
    await expect(page.getByText('Resident moved out.')).toBeVisible()

    await page.getByRole('link', { name: 'Property', exact: true }).click()
    await expect(unitRow.getByText('Vacant')).toBeVisible()

    await residentPage.reload()
    await expect(residentPage).toHaveURL(/\/login$/)
    await signIn(residentPage, residentEmail, replacement)
    await expect(residentPage.getByRole('alert')).toHaveText('Check your community code, email and password.')
  } finally {
    await other.close()
  }
})
