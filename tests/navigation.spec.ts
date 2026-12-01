import { test, expect } from '@playwright/test'
import { testConfig } from './test.config'

test.describe('Navigation', () => {
  test('home page loads with 200', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
  })

  test('all site pages return 200', async ({ page }) => {
    for (const path of testConfig.pages) {
      const response = await page.goto(path)
      expect(response?.status(), `${path} should return 200`).toBe(200)
    }
  })

  test('navigation renders on homepage', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('header, nav, [role="navigation"]').first()).toBeVisible()
  })

  test('shared Navigation component renders with search link', async ({ page }) => {
    const response = await page.goto('/cookie-policy/')
    expect(response?.status()).toBe(200)
    await expect(page.locator('nav[aria-label="Main navigation"]')).toBeVisible()
    const searchEl = page.locator(`[aria-label="${testConfig.navigation.searchLabel}"]`)
    await expect(searchEl).toBeVisible({ timeout: 15000 })
    await expect(searchEl).toHaveAttribute('href', /duckduckgo\.com/)
  })

  test('old WordPress slug redirects work', async ({ page }) => {
    const redirects: [string, string][] = [
      ['/certification/', '/certification/'],
      ['/charity/', '/charity/'],
      ['/resume/', '/resume/'],
      ['/wgu-referral/', '/wgu-referral/'],
      ['/psu-arl-referral/', '/psu-arl-referral/'],
    ]
    for (const [from, to] of redirects) {
      await page.goto(from)
      await page.waitForURL(`**${to}`, { timeout: 5000 })
      expect(page.url()).toContain(to)
    }
  })

  test('long URLs redirect to short canonical URLs', async ({ page }) => {
    const redirects: [string, string][] = [
      ['/free-for-charity/', '/charity/'],
      ['/certification-guides/', '/certification/'],
      ['/wgu-referral-program/', '/wgu-referral/'],
      ['/psu-arl-referral-program/', '/psu-arl-referral/'],
      ['/western-governors-university-bs-it/', '/education/'],
      ['/it-project-management-resume-of-clarke-moyer/', '/resume/'],
    ]
    for (const [from, to] of redirects) {
      await page.goto(from)
      await page.waitForURL(`**${to}`, { timeout: 5000 })
      expect(page.url()).toContain(to)
    }
  })

  // ── Menu structure ──────────────────────────────────────────────────────────

  test('Walk and Talk is a top-level featured link', async ({ page }) => {
    await page.goto('/cookie-policy/')
    const link = page.locator('nav[aria-label="Main navigation"]').getByRole('link', { name: /^WALK AND TALK$/ })
    await expect(link).toBeVisible()
    await link.click()
    await page.waitForURL('**/walk-and-talk/**', { timeout: 8000 })
  })

  test('each branch dropdown contains its expected links', async ({ page }) => {
    await page.goto('/cookie-policy/')
    const nav = page.locator('nav[aria-label="Main navigation"]')
    const branches: [string, RegExp[]][] = [
      [
        'EDUCATION',
        [
          /All passing guides/i,
          /CISSP passing guide/i,
          /CompTIA continuing/i,
          /Professional development/i,
          /Industry conferences/i,
          /Degrees overview/i,
          /Smeal/i,
          /WGU: BS-IT/i,
          /UMUC/i,
          /Cochise/i,
          /WGU referral/i,
        ],
      ],
      ['CHARITY', [/^FREE FOR CHARITY$/i, /About Free For Charity/i]],
      ['ABOUT', [/Who I Am/i, /Resume/i, /Family/i, /PSU-ARL employee referral/i]],
      ['FUN', [/Books & Reading/i, /^COOKING$/i, /Quotes/i, /More fun/i]],
    ]
    for (const [label, links] of branches) {
      await nav.getByRole('button', { name: label, exact: true }).hover()
      for (const name of links) {
        await expect(nav.getByRole('link', { name }).first()).toBeVisible({ timeout: 5000 })
      }
    }
  })

  test('referral programs and legacy offer are not top-level items', async ({ page }) => {
    await page.goto('/cookie-policy/')
    const nav = page.locator('nav[aria-label="Main navigation"]')
    await expect(nav.getByRole('link', { name: /WGU REFERRAL PROGRAM/i })).toHaveCount(0)
    await expect(nav.getByRole('link', { name: /PSU-ARL REFERRAL PROGRAM/i })).toHaveCount(0)
    await expect(nav.getByRole('link', { name: /Personal Project Manager/i })).toHaveCount(0)
    await expect(nav.getByRole('button', { name: 'CERTIFICATIONS', exact: true })).toHaveCount(0)
  })

  test('TABS link opens the TABS page', async ({ page }) => {
    await page.goto('/cookie-policy/')
    await page
      .locator('nav[aria-label="Main navigation"]')
      .getByRole('link', { name: /^TABS$/ })
      .click()
    await page.waitForURL('**/tabs/**', { timeout: 8000 })
    await expect(page.getByRole('heading', { level: 1, name: 'TABS' })).toBeVisible()
  })

  // ── Mobile menu ─────────────────────────────────────────────────────────────

  test('mobile menu leads with Walk and Talk and folds branches', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/cookie-policy/')
    const hamburger = page.getByRole('button', { name: /toggle menu/i })
    await expect(hamburger).toBeVisible({ timeout: 10000 })
    await hamburger.click()
    const menu = page.locator('#mobile-menu')
    await expect(menu.getByRole('link', { name: /BOOK WALK AND TALK/i })).toBeVisible()
    // Branches start collapsed
    const education = menu.getByRole('button', { name: 'EDUCATION' })
    await expect(education).toHaveAttribute('aria-expanded', 'false')
    await expect(menu.getByRole('link', { name: /Smeal/i })).toBeHidden()
    await education.click()
    await expect(education).toHaveAttribute('aria-expanded', 'true')
    await expect(menu.getByText('CERTIFICATIONS', { exact: true })).toBeVisible()
    await expect(menu.getByText('DEGREES', { exact: true })).toBeVisible()
    await menu.getByRole('link', { name: /Smeal/i }).click()
    await page.waitForURL('**/education/smeal-dba/**', { timeout: 8000 })
    await expect(menu).toHaveCount(0)
  })

  test('logo/brand link navigates to /', async ({ page }) => {
    await page.goto('/cookie-policy/')
    // The brand link contains "CLARKE MOYER" text
    await page
      .getByRole('link', { name: /Clarke Moyer/i })
      .first()
      .click()
    await expect(page).toHaveURL('/')
  })

  test('ABOUT > Who I Am nav link navigates correctly', async ({ page }) => {
    await page.goto('/cookie-policy/')
    const about = page.locator('nav[aria-label="Main navigation"]').getByText('ABOUT', { exact: true })
    await about.hover()
    await page
      .getByRole('link', { name: /Who I Am/i })
      .first()
      .click()
    await page.waitForURL('**/who-i-am**', { timeout: 8000 })
    expect(page.url()).toContain('/who-i-am')
  })

  test('FUN > Cooking nav link navigates correctly', async ({ page }) => {
    await page.goto('/cookie-policy/')
    const fun = page.locator('nav[aria-label="Main navigation"]').getByText('FUN', { exact: true })
    await fun.hover()
    await page
      .getByRole('link', { name: /^COOKING$/i })
      .first()
      .click()
    await page.waitForURL('**/cooking**', { timeout: 8000 })
    expect(page.url()).toContain('/cooking')
  })
})
