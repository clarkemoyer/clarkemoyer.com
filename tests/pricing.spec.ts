import { expect, test } from '@playwright/test'

test.describe('Walk and Talk pricing', () => {
  test('desktop visitors can reach clear pricing and keep text as the primary action', async ({
    page,
  }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    await nav.getByRole('link', { name: /^pricing$/i }).click()
    await expect(page).toHaveURL(/\/pricing\/$/)
    await expect(page.getByRole('heading', { name: 'Walk and Talk pricing' })).toBeVisible()
    await expect(page.getByText('One paid product', { exact: true })).toBeVisible()
    await expect(page.getByText('$3,000 total', { exact: true })).toBeVisible()
    await expect(page.getByText('$750 to book your first hour', { exact: true })).toBeVisible()
    await expect(page.getByText('$2,250 before the second session', { exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: /^Text Clarke at/ })).toHaveAttribute(
      'href',
      /^sms:\+/
    )
    await page.getByRole('link', { name: 'See the online booking option' }).click()
    await expect(page.locator('#online-booking').getByRole('link')).toHaveAttribute(
      'href',
      /^https:\/\/outlook\.office\.com\/bookwithme\//
    )
    await page.getByRole('link', { name: 'See pricing and what’s included' }).click()
    await expect(page).toHaveURL(/\/pricing\/$/)
  })

  test('mobile visitors can find pricing in the menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    await nav.getByRole('button', { name: 'Toggle menu' }).click()
    await nav.getByRole('link', { name: /^pricing$/i }).click()
    await expect(page.getByRole('heading', { name: 'Walk and Talk pricing' })).toBeVisible()
  })
})
