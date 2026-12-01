import { test, expect } from '@playwright/test'
import { testConfig } from './test.config'

/**
 * Cookie Consent Tests
 * Note: cookie consent component lands via feat/cookie-consent-v2.
 * These tests will fully activate once that PR merges into main.
 * For now they gracefully skip when the banner is not present.
 */

test.describe('Cookie Consent Banner', () => {
  test.beforeEach(async ({ page, context }) => {
    await context.clearCookies()
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
  })

  test('banner shows on first visit (when consent component present)', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    const isPresent = await banner.count()
    if (isPresent === 0) {
      test.skip()
      return
    }
    await expect(banner).toBeVisible()
    await expect(banner.getByRole('button', { name: testConfig.cookieConsent.buttons.acceptAll })).toBeVisible()
    await expect(banner.getByRole('button', { name: testConfig.cookieConsent.buttons.declineAll })).toBeVisible()
  })

  test('banner hides after Accept All', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    if (await banner.count() === 0) { test.skip(); return }
    await page.getByRole('button', { name: 'Accept All' }).click()
    await expect(banner).not.toBeVisible()
  })

  test('footer Your Privacy Choices link is always available and opens preferences', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    if (await banner.count() === 0) { test.skip(); return }

    const footerChoices = page.locator('footer').getByRole('button', { name: 'Your Privacy Choices' })
    await expect(footerChoices).toBeVisible()

    await page.getByRole('button', { name: 'Accept All' }).click()
    await footerChoices.click()
    await expect(page.locator('[role="dialog"][aria-modal="true"]')).toBeVisible()
  })

  test('US time zone: GA4 consent granted by default, Clarity not', async ({ browser }) => {
    const context = await browser.newContext({ timezoneId: 'America/New_York' })
    const page = await context.newPage()
    await page.goto('/')
    const evt = await page.waitForFunction(() =>
      (window.dataLayer as Array<Record<string, unknown>> | undefined)?.find(
        (e) => e && e.event === 'consent_update'
      )
    )
    expect(await evt.jsonValue()).toMatchObject({
      analytics_consent: 'granted',
      analytics_consent_explicit: 'denied',
    })
    await context.close()
  })

  test('EU time zone: analytics denied until Accept', async ({ browser }) => {
    const context = await browser.newContext({ timezoneId: 'Europe/Berlin' })
    const page = await context.newPage()
    await page.goto('/')
    const evt = await page.waitForFunction(() =>
      (window.dataLayer as Array<Record<string, unknown>> | undefined)?.find(
        (e) => e && e.event === 'consent_update'
      )
    )
    expect(await evt.jsonValue()).toMatchObject({ analytics_consent: 'denied' })
    await context.close()
  })

  test('Customize opens modal', async ({ page }) => {
    const banner = page.locator('[role="region"][aria-label="Cookie consent notice"]')
    if (await banner.count() === 0) { test.skip(); return }
    await page.getByRole('button', { name: 'Customize' }).click()
    const modal = page.locator('[role="dialog"][aria-modal="true"]')
    await expect(modal).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(modal).not.toBeVisible()
  })
})
