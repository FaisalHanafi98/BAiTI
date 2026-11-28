import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  residentEmail: string
  residentPassword: string
  managerEmail: string
  managerPassword: string
}

const fixturePath = process.env.BAITI_P17_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P17 notification centre and arrears view', () => {
  test.skip(!fixturePath, 'BAITI_P17_FIXTURE is not set')

  test('resident views bell badge -> marks read in centre -> clears all -> manager inspects arrears', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture

    const resCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    const mgrCtx = await browser.newContext()
    try {
      const resPage = await resCtx.newPage()
      await signIn(resPage, f.slug, f.residentEmail, f.residentPassword)

      const bell = resPage.getByRole('link', { name: /Notifications/ })
      await expect(bell).toContainText('2')

      await bell.click()
      await expect(resPage.getByRole('heading', { name: 'Notifications' })).toBeVisible()

      const overflow = await resPage.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      await resPage.getByRole('button', { name: 'Mark read', exact: true }).first().click()
      await expect(bell).toContainText('1')

      await resPage.getByRole('button', { name: 'Mark all read', exact: true }).click()
      await expect(bell).toContainText('0')

      const mgrPage = await mgrCtx.newPage()
      await signIn(mgrPage, f.slug, f.managerEmail, f.managerPassword)
      await mgrPage.getByRole('link', { name: 'Arrears', exact: true }).click()
      await expect(mgrPage.getByRole('heading', { name: 'Arrears' })).toBeVisible()
      const arrearsRow = mgrPage.locator('tr', { hasText: `${f.prefix}-10A` })
      await expect(arrearsRow).toContainText('MYR 200.00')
      await expect(arrearsRow).toContainText('14 d')
    } finally {
      await resCtx.close()
      await mgrCtx.close()
    }
  })
})
