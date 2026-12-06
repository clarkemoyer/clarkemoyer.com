import { expect, test } from '@playwright/test'

test('mobile ad visitors see the full price and a text-first next step', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/walk-and-talk/readiness/')
  await expect(
    page.getByRole('heading', { name: 'Find what could hold up your rollout before you commit.' })
  ).toBeVisible()
  await expect(
    page.getByText('Four one-hour sessions. $3,000 total, with $750 to book the first hour.')
  ).toBeVisible()
  const textLinks = page.getByRole('link', { name: 'Text Clarke about your rollout' })
  await expect(textLinks).toHaveCount(2)
  await expect(textLinks.first()).toHaveAttribute('href', /^sms:\+/)
  await expect(textLinks.last()).toHaveAttribute('href', /^sms:\+/)
  await expect(page.getByText('$2,250 balance before session two')).toBeVisible()
})
