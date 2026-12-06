import { expect, test } from '@playwright/test'

const walkDraft = /\?body=Hi%20Clarke%2C%20can%20we%20talk%20about%20Walk%20and%20Talk/
const speakingDraft = /\?body=Hi%20Clarke%2C%20can%20we%20talk%20about%20a%20speaking%20engagement/

test('speaking has its own page with an editable SMS draft', async ({ page }) => {
  await page.goto('/contact/')
  await page.getByRole('link', { name: 'See speaking engagements' }).click()
  await expect(page).toHaveURL(/\/speaking\/$/)
  await expect(page.getByRole('link', { name: 'Text Clarke about speaking' })).toHaveAttribute(
    'href',
    speakingDraft
  )
  await expect(page.locator('main a[href^="sms:"]')).toHaveCount(2)
  await expect(page.locator('main a[href^="sms:"]').last()).toHaveAttribute('href', speakingDraft)
})

test('Walk and Talk keeps its own SMS draft and no speaking section on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/walk-and-talk/')
  await expect(page.getByRole('heading', { name: 'Speaking Engagements' })).toHaveCount(0)
  await expect(
    page.getByRole('link', { name: 'Text Clarke Moyer', exact: true }).first()
  ).toHaveAttribute('href', walkDraft)
  await expect(
    page.locator('main a').filter({ hasText: '(520) 222-8104' }).first()
  ).toHaveAttribute('href', walkDraft)
})
