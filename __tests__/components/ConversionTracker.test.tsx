import React from 'react'
import { render, fireEvent } from '@testing-library/react'
import ConversionTracker from '../../src/components/ConversionTracker'
import { classifyLink, trackEvent } from '../../src/lib/analytics'

const BOOK =
  'https://outlook.office.com/bookwithme/user/abc@moyermanagement.com/meetingtype/iidM9O3-JkOFO5c_F3ZpVg2?anonymous'

function setConsent(analytics: boolean | null) {
  if (analytics === null) localStorage.removeItem('cookie-consent')
  else
    localStorage.setItem(
      'cookie-consent',
      JSON.stringify({ necessary: true, analytics, marketing: false })
    )
}

const realDateTimeFormat = Intl.DateTimeFormat
function setTimeZone(timeZone: string) {
  jest
    .spyOn(Intl, 'DateTimeFormat')
    .mockImplementation(
      () => ({ resolvedOptions: () => ({ timeZone }) }) as unknown as Intl.DateTimeFormat
    )
}

afterEach(() => {
  jest.restoreAllMocks()
  Intl.DateTimeFormat = realDateTimeFormat
  delete (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl
})

beforeEach(() => {
  // Default to an opt-in region so "no stored choice" means no tracking.
  setTimeZone('Europe/Berlin')
  localStorage.clear()
  document.cookie = 'cookie-consent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/'
  window.dataLayer = []
})

describe('classifyLink', () => {
  it('tracks Bookings links without leaking the mailbox address', () => {
    const evt = classifyLink(BOOK, '/walk-and-talk/', 'Book 60 min')
    expect(evt?.event).toBe('walk_and_talk_booking_click')
    expect(evt?.params.booking_type).toBe('iidM9O3-JkOFO5c_F3ZpVg2')
    expect(JSON.stringify(evt)).not.toContain('@')
  })

  it('tracks mailto and sms without the address or number', () => {
    const mail = classifyLink(
      'mailto:clarke@moyermanagement.com',
      '/contact/',
      'clarke@moyermanagement.com'
    )
    expect(mail?.event).toBe('contact_click')
    expect(mail?.params.contact_method).toBe('mailto')
    expect(JSON.stringify(mail)).not.toContain('moyermanagement')
    const sms = classifyLink('sms:+15202228104', '/contact/', 'Text (520) 222-8104')
    expect(sms?.params.contact_method).toBe('sms')
    expect(JSON.stringify(sms)).not.toContain('5202228104')
    expect(JSON.stringify(sms)).not.toContain('222-8104')
  })

  it.each(['hero', 'offer'])(
    'tags the readiness %s SMS click without contact details',
    (placement) => {
      const evt = classifyLink(
        'sms:+15551234567?body=example',
        '/clarkemoyer.com/walk-and-talk/readiness/',
        'Text (555) 123-4567',
        'https://clarkemoyer.com',
        placement
      )
      expect(evt?.event).toBe('contact_click')
      expect(evt?.params).toMatchObject({
        link_url: 'sms:',
        link_text: 'sms',
        contact_method: 'sms',
        cta_destination: `walk_and_talk_readiness_${placement}`,
      })
      expect(JSON.stringify(evt)).not.toMatch(/555|example/)
    }
  )

  it('ignores unrecognized placements and never tags other pages or protocols', () => {
    const origin = 'https://clarkemoyer.com'
    const route = '/walk-and-talk/readiness/'
    for (const [href, path, placement] of [
      ['sms:+15551234567', route, 'unknown'],
      ['sms:+15551234567', '/contact/', 'hero'],
      ['mailto:example@example.com', route, 'hero'],
      ['sms:+15551234567', route, undefined],
    ] as const) {
      expect(
        classifyLink(href, path, '', origin, placement)?.params.cta_destination
      ).toBeUndefined()
    }
  })

  it('tracks LinkedIn profile links as contact', () => {
    expect(
      classifyLink('https://www.linkedin.com/in/clarkemoyer/', '/')?.params.contact_method
    ).toBe('linkedin')
  })

  it('tracks Amazon affiliate links with ASIN and tag', () => {
    const evt = classifyLink('https://www.amazon.com/dp/1260464016?tag=clarkemoyer-20', '/books/')
    expect(evt?.event).toBe('affiliate_click')
    expect(evt?.params).toMatchObject({ asin: '1260464016', affiliate_tag: 'clarkemoyer-20' })
    expect(classifyLink('https://www.amazon.com/s?k=pmp&tag=clarkemoyer-20', '/')?.event).toBe(
      'affiliate_click'
    )
  })

  it('tracks referral program outbound links', () => {
    expect(
      classifyLink('https://psu.wd1.myworkdayjobs.com/PSU_Staff?q=ARL', '/psu-arl-referral/')
        ?.params.referral_program
    ).toBe('psu_arl')
    expect(classifyLink('https://www.arl.army.mil/careers/', '/')?.params.referral_program).toBe(
      'psu_arl'
    )
    expect(
      classifyLink('https://www.wgu.edu/referral', '/wgu-referral/')?.params.referral_program
    ).toBe('wgu')
  })

  it('tracks internal CTAs to Walk and Talk or Contact, but not self-links', () => {
    expect(classifyLink('/walk-and-talk/', '/certification/')?.event).toBe(
      'walk_and_talk_cta_click'
    )
    expect(classifyLink('/contact', '/')?.params.cta_destination).toBe('/contact')
    expect(classifyLink('/walk-and-talk', '/walk-and-talk/')).toBeNull()
    // GitHub Pages basePath builds
    expect(
      classifyLink('/clarkemoyer.com/walk-and-talk/', '/clarkemoyer.com/')?.params.cta_destination
    ).toBe('/walk-and-talk')
    expect(classifyLink('/clarkemoyer.com/contact/', '/clarkemoyer.com/contact/')).toBeNull()
  })

  it('ignores unrelated links', () => {
    expect(classifyLink('/certification/', '/')).toBeNull()
    expect(classifyLink('https://freeforcharity.org', '/')).toBeNull()
    expect(classifyLink('#main-content', '/')).toBeNull()
    expect(classifyLink('javascript:void(0)', '/')).toBeNull()
  })
})

describe('trackEvent consent gate', () => {
  const evt = { event: 'affiliate_click' as const, params: { link_url: 'x' } }

  it('does nothing without a stored choice in an opt-in region', () => {
    setConsent(null)
    expect(trackEvent(evt)).toBe(false)
    expect(window.dataLayer).toEqual([])
  })

  it('pushes by default without a stored choice outside opt-in regions', () => {
    setTimeZone('America/New_York')
    setConsent(null)
    expect(trackEvent(evt)).toBe(true)
  })

  it('treats Global Privacy Control as an opt-out by default', () => {
    setTimeZone('America/Los_Angeles')
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: true, configurable: true })
    setConsent(null)
    expect(trackEvent(evt)).toBe(false)
  })

  it('respects a stored decline outside opt-in regions', () => {
    setTimeZone('America/Chicago')
    setConsent(false)
    expect(trackEvent(evt)).toBe(false)
  })

  it('does nothing when analytics was declined', () => {
    setConsent(false)
    expect(trackEvent(evt)).toBe(false)
    expect(window.dataLayer).toEqual([])
  })

  it('pushes when analytics consent is granted', () => {
    setConsent(true)
    expect(trackEvent(evt)).toBe(true)
    expect(window.dataLayer).toEqual([{ event: 'affiliate_click', link_url: 'x' }])
  })

  it('falls back to the cookie when localStorage holds invalid JSON', () => {
    localStorage.setItem('cookie-consent', '{not json')
    document.cookie = `cookie-consent=${encodeURIComponent(
      JSON.stringify({ necessary: true, analytics: true, marketing: false })
    )}; path=/`
    expect(trackEvent(evt)).toBe(true)
  })

  it('falls back to the consent cookie', () => {
    document.cookie = `cookie-consent=${encodeURIComponent(
      JSON.stringify({ necessary: true, analytics: true, marketing: false })
    )}; path=/`
    expect(trackEvent(evt)).toBe(true)
  })
})

describe('ConversionTracker', () => {
  it('pushes a booking event when a Bookings link is clicked with consent', () => {
    setConsent(true)
    const { getByText } = render(
      <>
        <ConversionTracker />
        <a href={BOOK} onClick={(e) => e.preventDefault()}>
          <span>Book now</span>
        </a>
      </>
    )
    fireEvent.click(getByText('Book now'))
    expect(window.dataLayer).toHaveLength(1)
    expect((window.dataLayer as Array<Record<string, string>>)[0].event).toBe(
      'walk_and_talk_booking_click'
    )
  })

  it.each([true, false])('respects consent for readiness clicks: %s', (allowed) => {
    const original = window.location.pathname
    window.history.replaceState({}, '', '/walk-and-talk/readiness/')
    try {
      setConsent(allowed)
      const { getByText } = render(
        <>
          <ConversionTracker />
          <a href="sms:+15551234567" data-readiness-cta="hero" onClick={(e) => e.preventDefault()}>
            Text about the rollout
          </a>
        </>
      )
      fireEvent.click(getByText('Text about the rollout'))
      if (allowed) {
        expect(window.dataLayer).toHaveLength(1)
        expect(window.dataLayer?.[0]).toMatchObject({
          event: 'contact_click',
          contact_method: 'sms',
          cta_destination: 'walk_and_talk_readiness_hero',
        })
      } else {
        expect(window.dataLayer).toEqual([])
      }
    } finally {
      window.history.replaceState({}, '', original)
    }
  })

  it('pushes nothing on click without consent', () => {
    const { getByText } = render(
      <>
        <ConversionTracker />
        <a href={BOOK} onClick={(e) => e.preventDefault()}>
          Book now
        </a>
      </>
    )
    fireEvent.click(getByText('Book now'))
    expect(window.dataLayer).toEqual([])
  })
})
