import { devices, expect, test } from '@playwright/test'

const SAMPLE_ROUTES = [
  ['/', 'reaching out about'],
  ['/contact/', 'reaching out about'],
  ['/pricing/', 'talk about Walk and Talk'],
  ['/walk-and-talk/', 'registered 501'],
  ['/speaking/', 'speaking engagement'],
  ['/privacy-policy/', 'privacy policy'],
  ['/sms-terms/', 'question about texting'],
] as const

async function assertSmsLinks(
  page: import('@playwright/test').Page,
  route: string,
  contextText: string,
  separator: '?' | '&'
) {
  await page.goto(route)
  const links = page.locator('a[href^="sms:"]')
  const pattern = new RegExp(`^sms:\\+15202228104\\${separator}body=.+$`)
  await expect(links.first()).toHaveAttribute('href', pattern)
  await expect
    .poll(() =>
      links.evaluateAll(
        (anchors, marker) => anchors.every((a) => a.getAttribute('href')?.includes(marker)),
        separator + 'body='
      )
    )
    .toBe(true)
  const hrefs = await links.evaluateAll((anchors) =>
    anchors.map((a) => a.getAttribute('href') ?? '')
  )
  expect(hrefs.every((href) => pattern.test(href))).toBe(true)
  const bodies = hrefs.map((href) => decodeURIComponent(href.split('body=')[1]))
  expect(bodies.some((body) => body.includes(contextText))).toBe(true)
  expect(bodies.some((body) => body.includes('reaching out about'))).toBe(true)
}

test('all main and footer SMS drafts keep the recipient and page context', async ({ page }) => {
  for (const [route, body] of SAMPLE_ROUTES) await assertSmsLinks(page, route, body, '?')
})

test('iPhone browser identity gets compatible SMS draft links after hydration', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ ...devices['iPhone 13'], baseURL })
  try {
    const page = await context.newPage()
    for (const [route, body] of SAMPLE_ROUTES) await assertSmsLinks(page, route, body, '&')
  } finally {
    await context.close()
  }
})

test('the static HTML keeps the standard draft even if JavaScript is off', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    await assertSmsLinks(await context.newPage(), '/pricing/', 'talk about Walk and Talk', '?')
  } finally {
    await context.close()
  }
})
