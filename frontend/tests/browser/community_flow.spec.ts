import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  managerEmail: string
  managerPassword: string
  ownerEmail: string
  ownerPassword: string
  tenantEmail: string
  tenantPassword: string
}

const fixturePath = process.env.BAITI_P15_BROWSER_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P15 community targeted announcement visibility', () => {
  test.skip(!fixturePath, 'BAITI_P15_BROWSER_FIXTURE is not set')

  test('owner sees OWNERS announcement while tenant sees TENANTS and neither sees the other', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const ownerTitle = `${f.prefix}-OwnersOnly`
    const tenantTitle = `${f.prefix}-TenantsOnly`

    const managerCtx = await browser.newContext()
    const ownerCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    const tenantCtx = await browser.newContext()
    try {
      const managerPage = await managerCtx.newPage()
      await signIn(managerPage, f.slug, f.managerEmail, f.managerPassword)
      await managerPage.getByRole('link', { name: 'Announcements', exact: true }).click()

      await managerPage.getByRole('button', { name: 'Post announcement', exact: true }).click()
      await managerPage.getByRole('textbox', { name: 'Title' }).fill(ownerTitle)
      await managerPage.getByRole('combobox', { name: 'Target audience' }).selectOption('OWNERS')
      await managerPage.getByRole('textbox', { name: 'Message' }).fill('Owner AGM notice')
      await managerPage.getByRole('button', { name: 'Publish announcement', exact: true }).click()
      await expect(managerPage.getByRole('heading', { name: ownerTitle })).toBeVisible()

      await managerPage.getByRole('button', { name: 'Post announcement', exact: true }).click()
      await managerPage.getByRole('textbox', { name: 'Title' }).fill(tenantTitle)
      await managerPage.getByRole('combobox', { name: 'Target audience' }).selectOption('TENANTS')
      await managerPage.getByRole('textbox', { name: 'Message' }).fill('Tenant parking tag check')
      await managerPage.getByRole('button', { name: 'Publish announcement', exact: true }).click()
      await expect(managerPage.getByRole('heading', { name: tenantTitle })).toBeVisible()

      const ownerPage = await ownerCtx.newPage()
      await signIn(ownerPage, f.slug, f.ownerEmail, f.ownerPassword)
      await ownerPage.getByRole('button', { name: 'More', exact: true }).click()
      await ownerPage
        .getByRole('dialog', { name: 'More' })
        .getByRole('link', { name: 'Announcements', exact: true })
        .click()
      await expect(ownerPage.getByRole('heading', { name: ownerTitle })).toBeVisible()
      await expect(ownerPage.getByRole('heading', { name: tenantTitle })).toHaveCount(0)

      const tenantPage = await tenantCtx.newPage()
      await signIn(tenantPage, f.slug, f.tenantEmail, f.tenantPassword)
      await tenantPage.getByRole('link', { name: 'Announcements', exact: true }).click()
      await expect(tenantPage.getByRole('heading', { name: tenantTitle })).toBeVisible()
      await expect(tenantPage.getByRole('heading', { name: ownerTitle })).toHaveCount(0)
    } finally {
      await managerCtx.close()
      await ownerCtx.close()
      await tenantCtx.close()
    }
  })
})
