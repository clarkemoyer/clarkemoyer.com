import { isOptInRegion, pushConsentState } from '../../src/lib/consent'

describe('isOptInRegion', () => {
  it.each([
    'Europe/London',
    'Europe/Zurich',
    'Europe/Dublin',
    'Atlantic/Canary',
    'Asia/Nicosia',
    'Indian/Reunion',
  ])('treats %s as opt-in', (tz) => expect(isOptInRegion(tz)).toBe(true))

  it.each(['America/New_York', 'America/Los_Angeles', 'Pacific/Honolulu', 'Asia/Tokyo', 'UTC'])(
    'treats %s as default-on',
    (tz) => expect(isOptInRegion(tz)).toBe(false)
  )

  it('falls back to opt-in when the time zone is unknown', () => {
    expect(isOptInRegion('')).toBe(true)
  })
})

describe('pushConsentState', () => {
  beforeEach(() => {
    window.dataLayer = []
  })

  const consentEvent = () =>
    (window.dataLayer as Array<Record<string, unknown>>).find((e) => e.event === 'consent_update')

  it('grants GA4 but not Clarity for a default (non-explicit) grant', () => {
    pushConsentState(true, false)
    expect(consentEvent()).toMatchObject({
      analytics_consent: 'granted',
      analytics_consent_explicit: 'denied',
    })
  })

  it('grants both after an explicit accept', () => {
    pushConsentState(true, true)
    expect(consentEvent()).toMatchObject({
      analytics_consent: 'granted',
      analytics_consent_explicit: 'granted',
    })
  })

  it('sends a Consent Mode update with ad signals denied', () => {
    pushConsentState(true, true)
    const update = (window.dataLayer as unknown[]).find(
      (e) => typeof e === 'object' && e !== null && (e as ArrayLike<unknown>)[0] === 'consent'
    ) as ArrayLike<unknown>
    expect(update[1]).toBe('update')
    expect(update[2]).toMatchObject({ analytics_storage: 'granted', ad_storage: 'denied' })
  })
})
