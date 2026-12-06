import { test, expect } from '@playwright/test'

/**
 * Walk and Talk consulting page tests.
 * Validates the text-first call to action, pricing, availability windows,
 * booking URL and linked orgs.
 */

test.describe('Walk and Talk consulting page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/walk-and-talk/')
  })

  test('has "Walk and Talk" in h1', async ({ page }) => {
    const h1 = page.locator('h1').first()
    await expect(h1).toContainText('Walk and Talk')
  })

  test('primary call to action texts Clarke', async ({ page }) => {
    const cta = page.locator('a[href^="sms:"]', { hasText: 'Text Clarke Moyer' }).first()
    await expect(cta).toBeVisible()
    await expect(cta).toHaveAttribute('href', /^sms:\+1\d{10}\?body=/)
    expect(new URL((await cta.getAttribute('href')) ?? '').searchParams.get('body')).toContain(
      'Walk and Talk'
    )
  })

  test('links to the SMS terms', async ({ page }) => {
    await expect(page.locator('a[href^="/sms-terms"]').first()).toBeVisible()
  })

  test('makes no 24-hour summary promise', async ({ page }) => {
    await expect(page.locator('body')).not.toContainText('24 hours')
  })

  test('has "$750" (1-hour price) in content', async ({ page }) => {
    await expect(page.locator('body')).toContainText('$750')
  })

  test('has "$3,000" (4-hour minimum) in content', async ({ page }) => {
    await expect(page.locator('body')).toContainText('$3,000')
  })

  test('has link to freeforcharity.org', async ({ page }) => {
    const link = page.locator('a[href*="freeforcharity.org"]').first()
    await expect(link).toBeVisible()
  })

  test('has link to the TABS page', async ({ page }) => {
    const link = page.locator('a[href^="/tabs"]').first()
    await expect(link).toBeVisible()
  })

  test('keeps an online booking link for the first hour', async ({ page }) => {
    const bookingLinks = page.locator('a[href*="outlook.office.com"]')
    const count = await bookingLinks.count()
    expect(count, 'Expected a booking link').toBeGreaterThanOrEqual(1)
  })

  test('has "1:30" availability window', async ({ page }) => {
    await expect(page.locator('body')).toContainText('1:30')
  })

  test('has "5:30" availability window', async ({ page }) => {
    await expect(page.locator('body')).toContainText('5:30')
  })

  test('has "Mon–Fri" availability text', async ({ page }) => {
    await expect(page.locator('body')).toContainText('Mon–Fri')
  })
})
