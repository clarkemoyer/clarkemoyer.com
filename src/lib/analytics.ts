/**
 * Conversion tracking for clarkemoyer.com.
 *
 * Events are pushed to the GTM dataLayer only when analytics consent applies:
 * an explicit Accept, or the default outside the EEA/UK/CH for visitors who
 * have not opted out (see src/lib/consent.ts). GTM forwards them to GA4
 * (see docs/ANALYTICS_EVENTS.md for the GTM and GA4 setup).
 */

import { effectiveAnalyticsConsent } from './consent'

export type TrackedEventName =
  | 'walk_and_talk_booking_click'
  | 'contact_click'
  | 'walk_and_talk_cta_click'
  | 'affiliate_click'
  | 'referral_click'

export interface TrackedEvent {
  event: TrackedEventName
  params: Record<string, string>
}

const SITE_HOSTS = new Set(['clarkemoyer.com', 'www.clarkemoyer.com'])

const REFERRAL_HOSTS: Array<{ match: (host: string) => boolean; program: string }> = [
  { match: (h) => h === 'wgu.edu' || h.endsWith('.wgu.edu'), program: 'wgu' },
  { match: (h) => h.endsWith('.myworkdayjobs.com') && h.startsWith('psu.'), program: 'psu_arl' },
  { match: (h) => h === 'arl.army.mil' || h.endsWith('.arl.army.mil'), program: 'psu_arl' },
]

function isAmazonHost(host: string): boolean {
  return /(^|\.)amazon\.[a-z.]+$/.test(host) || host === 'amzn.to' || host === 'a.co'
}

const BASE_PATH = '/clarkemoyer.com'

/**
 * Strip the GitHub Pages basePath (when USE_BASE_PATH=true) and any trailing
 * slash so "/contact/", "/contact" and "/clarkemoyer.com/contact/" compare equal.
 */
function normalizePath(path: string): string {
  let p = path
  if (p === BASE_PATH || p.startsWith(`${BASE_PATH}/`)) p = p.slice(BASE_PATH.length) || '/'
  return p.length > 1 ? p.replace(/\/+$/, '') : p
}

function bookingType(url: URL): string {
  const m = url.pathname.match(/\/meetingtype\/([^/]+)/)
  return m ? m[1] : 'booking_page'
}

/**
 * Decide whether a link click is a conversion worth tracking.
 * Pure function: no DOM or consent checks, so it is easy to test.
 */
export function classifyLink(
  href: string,
  pagePath: string,
  linkText = '',
  origin = 'https://clarkemoyer.com',
  landingCtaPlacement?: string
): TrackedEvent | null {
  if (!href) return null
  let url: URL
  try {
    url = new URL(href, origin)
  } catch {
    return null
  }

  const base = {
    link_url: url.href,
    link_text: linkText.trim().replace(/\s+/g, ' ').slice(0, 100),
    page_path: pagePath,
  }

  const protocol = url.protocol
  if (protocol === 'mailto:' || protocol === 'sms:' || protocol === 'tel:') {
    // GA4 must not receive contact details: the address can be in the URL and
    // in the visible link text, so neither is sent.
    const method = protocol.replace(':', '')
    const isReadinessCta =
      protocol === 'sms:' &&
      normalizePath(pagePath) === '/walk-and-talk/readiness' &&
      (landingCtaPlacement === 'hero' || landingCtaPlacement === 'offer')
    return {
      event: 'contact_click',
      params: {
        ...base,
        link_url: protocol,
        link_text: method,
        contact_method: method,
        ...(isReadinessCta
          ? { cta_destination: `walk_and_talk_readiness_${landingCtaPlacement}` }
          : {}),
      },
    }
  }
  if (protocol !== 'http:' && protocol !== 'https:') return null

  const host = url.hostname.toLowerCase()

  if (host === 'outlook.office.com' && url.pathname.startsWith('/bookwithme/')) {
    return {
      event: 'walk_and_talk_booking_click',
      // The Bookings URL embeds a mailbox address; send only the meeting type.
      params: {
        ...base,
        link_url: 'https://outlook.office.com/bookwithme/',
        booking_type: bookingType(url),
      },
    }
  }

  if (isAmazonHost(host)) {
    const asin = url.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i)?.[1] ?? ''
    return {
      event: 'affiliate_click',
      params: {
        ...base,
        affiliate_network: 'amazon',
        affiliate_tag: url.searchParams.get('tag') ?? '',
        ...(asin ? { asin } : {}),
      },
    }
  }

  const referral = REFERRAL_HOSTS.find((r) => r.match(host))
  if (referral) {
    return { event: 'referral_click', params: { ...base, referral_program: referral.program } }
  }

  if (host === 'linkedin.com' || host.endsWith('.linkedin.com')) {
    if (url.pathname.toLowerCase().startsWith('/in/clarkemoyer')) {
      return { event: 'contact_click', params: { ...base, contact_method: 'linkedin' } }
    }
    return null
  }

  const originHost = new URL(origin).hostname
  if (SITE_HOSTS.has(host) || host === originHost) {
    const target = normalizePath(url.pathname)
    const current = normalizePath(pagePath)
    if ((target === '/walk-and-talk' || target === '/contact') && target !== current) {
      return {
        event: 'walk_and_talk_cta_click',
        params: { ...base, cta_destination: target },
      }
    }
  }

  return null
}

/**
 * True when GA4 may run: the visitor allowed analytics, or has not chosen yet
 * and is outside the opt-in regions without a Global Privacy Control signal.
 * See `src/lib/consent.ts`.
 */
export function hasAnalyticsConsent(): boolean {
  return effectiveAnalyticsConsent()
}

/** Push an event to the dataLayer, but only with analytics consent. */
export function trackEvent(evt: TrackedEvent): boolean {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) return false
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: evt.event, ...evt.params })
  return true
}
