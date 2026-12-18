import fs from 'node:fs'
import { expect, test, type Page } from '@playwright/test'

type Fixture = {
  slug: string
  prefix: string
  residentEmail: string
  residentPassword: string
  guardEmail: string
  guardPassword: string
}

const fixturePath = process.env.BAITI_P16_J4_FIXTURE

async function signIn(page: Page, slug: string, email: string, password: string) {
  await page.goto('/')
  await page.getByLabel(/community/i).fill(slug)
  await page.getByLabel(/email/i).fill(email)
  await page.getByLabel(/^password$/i).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
}

test.describe('P16 journey J4 visitor pre-registration and guard check-in/out', () => {
  test.skip(!fixturePath, 'BAITI_P16_J4_FIXTURE is not set')

  test('resident pre-registers visitor -> guard checks in with code -> checks out -> resident verifies history', async ({
    browser,
  }) => {
    const f = JSON.parse(fs.readFileSync(fixturePath!, 'utf-8')) as Fixture
    const visitorName = `${f.prefix}-Guest`

    const resCtx = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' })
    const guardCtx = await browser.newContext()
    try {
      const resPage = await resCtx.newPage()
      await signIn(resPage, f.slug, f.residentEmail, f.residentPassword)
      await resPage.getByRole('button', { name: 'More', exact: true }).click()
      await resPage
        .getByRole('dialog', { name: 'More' })
        .getByRole('link', { name: 'My visitors', exact: true })
        .click()
      await resPage.getByRole('button', { name: 'Pre-register visitor', exact: true }).click()
      await resPage.getByRole('textbox', { name: 'Visitor name' }).fill(visitorName)
      await resPage.getByRole('button', { name: 'Issue approval code', exact: true }).click()

      const codeCallout = resPage.getByRole('status')
      await expect(codeCallout).toBeVisible()
      const code = (await codeCallout.locator('strong').textContent())?.trim() ?? ''
      expect(code).toMatch(/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/)

      const overflow = await resPage.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBeLessThanOrEqual(1)

      const guardPage = await guardCtx.newPage()
      await signIn(guardPage, f.slug, f.guardEmail, f.guardPassword)
      await guardPage.getByRole('link', { name: 'Guardhouse console', exact: true }).click()
      await guardPage.getByRole('textbox', { name: 'Approval code' }).fill(code)
      await guardPage.getByRole('button', { name: 'Check in with code', exact: true }).click()

      const onSiteRow = guardPage.locator('tr', { hasText: visitorName })
      await expect(onSiteRow).toBeVisible()
      await onSiteRow.getByRole('button', { name: 'Check out', exact: true }).click()
      await expect(guardPage.locator('tr', { hasText: visitorName })).toHaveCount(0)

      await resPage.getByRole('button', { name: 'My visitors', exact: true }).click()
      await expect(resPage.locator('tr', { hasText: visitorName }).first()).toContainText('Used')
      await expect(resPage.locator('tr', { hasText: visitorName }).nth(1)).toContainText('Checked out')
    } finally {
      await resCtx.close()
      await guardCtx.close()
    }
  })
})
