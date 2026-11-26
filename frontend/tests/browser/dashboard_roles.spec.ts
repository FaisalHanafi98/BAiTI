import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  managerEmail: string
  managerPassword: string
  residentEmail: string
  residentPassword: string
  guardEmail: string
  guardPassword: string
}

const fixturePath = process.env.BAITI_P13_BROWSER_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P13 role dashboards & X-Request-Id correlation', () => {
  test.skip(!fixturePath, 'BAITI_P13_BROWSER_FIXTURE is not set')

  test('renders staff, resident, and guard dashboards with echoed X-Request-Id', async ({ browser }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const mgrCtx = await browser.newContext()
    const resCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    const guardCtx = await browser.newContext()
    try {
      const mgrPage = await mgrCtx.newPage()
      const mgrResponsePromise = mgrPage.waitForResponse(
        (res) => res.url().includes('/api/dashboard') && res.status() === 200,
      )
      await signIn(mgrPage, f.slug, f.managerEmail, f.managerPassword)
      const mgrRes = await mgrResponsePromise
      expect(mgrRes.headers()['x-request-id']).toBeTruthy()
      await expect(mgrPage.getByText('Open complaints')).toBeVisible()
      await expect(mgrPage.getByText('Pending maintenance')).toBeVisible()
      await expect(mgrPage.getByText('Unpaid or overdue bills')).toBeVisible()
      await expect(mgrPage.getByText('Unit occupancy')).toBeVisible()

      const resPage = await resCtx.newPage()
      await signIn(resPage, f.slug, f.residentEmail, f.residentPassword)
      await expect(resPage.getByText('Outstanding balance')).toBeVisible()
      await expect(resPage.getByText('RM 250.00')).toBeVisible()
      const overflow = await resPage.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      const guardPage = await guardCtx.newPage()
      await signIn(guardPage, f.slug, f.guardEmail, f.guardPassword)
      await expect(guardPage.getByText('Occupied units')).toBeVisible()
      await expect(guardPage.getByText(/P16/i)).toBeVisible()
    } finally {
      await mgrCtx.close()
      await resCtx.close()
      await guardCtx.close()
    }
  })
})
