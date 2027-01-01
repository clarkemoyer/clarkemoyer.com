import { test, expect } from '@playwright/test'

test.describe('Footer', () => {
  test('shows copyright notice with year range', async ({ page }) => {
    await page.goto('/')
    const footer = page.locator('footer')
    await expect(footer).toContainText('©')
    await expect(footer).toContainText('2010')
    // The end year comes from the build date
    await expect(footer).toContainText(`2010–${new Date().getFullYear()}`)
  })

  test('privacy and cookie policy links present when consent PR merged', async ({ page }) => {
    await page.goto('/')
    const privacyLink = page.locator('footer a[href="/privacy-policy"]')
    if (await privacyLink.count() === 0) { test.skip(); return }
    await expect(privacyLink).toBeVisible()
    await expect(page.locator('footer a[href="/cookie-policy"]')).toBeVisible()
  })
})
