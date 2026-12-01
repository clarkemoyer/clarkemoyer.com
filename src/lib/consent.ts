/**
 * Region-aware analytics consent.
 *
 * - EEA, UK and Switzerland (guessed from the browser time zone): opt-in.
 *   Nothing is measured until the visitor accepts.
 * - Everywhere else (mainly the US): GA4 runs by default with notice, and the
 *   visitor can opt out. Browsers that send Global Privacy Control are treated
 *   as opted out.
 * - Microsoft Clarity (session recording) only runs after an explicit Accept,
 *   in every region.
 *
 * The site is a static export with no server-side geo lookup, so the region is
 * a time-zone guess. When the guess fails, we fall back to opt-in.
 */

export interface CookiePreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export const CONSENT_KEY = 'cookie-consent'

/** Non-European time zones that belong to EEA countries (islands, outermost regions). */
const EEA_EXTRA_TIME_ZONES = new Set([
  'Atlantic/Reykjavik',
  'Atlantic/Canary',
  'Atlantic/Madeira',
  'Atlantic/Azores',
  'Atlantic/Faroe',
  'Arctic/Longyearbyen',
  'Asia/Nicosia',
  'Asia/Famagusta',
  'America/Guadeloupe',
  'America/Martinique',
  'America/Cayenne',
  'America/Marigot',
  'America/St_Barthelemy',
  'Indian/Reunion',
  'Indian/Mayotte',
])

/**
 * True when the visitor appears to be in a strict opt-in region (EEA, UK,
 * Switzerland). Every `Europe/*` zone counts, which also catches a few
 * non-EEA countries; erring toward opt-in is the safe direction.
 */
export function isOptInRegion(timeZone?: string): boolean {
  let tz = timeZone
  if (tz === undefined) {
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
      return true
    }
  }
  if (!tz) return true
  return tz.startsWith('Europe/') || EEA_EXTRA_TIME_ZONES.has(tz)
}

/** True when the browser sends a Global Privacy Control opt-out signal. */
export function hasGlobalPrivacyControl(): boolean {
  try {
    return (
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true
    )
  } catch {
    return false
  }
}

/** Analytics state for a visitor who has not made a choice yet. */
export function defaultAnalyticsConsent(): boolean {
  return !isOptInRegion() && !hasGlobalPrivacyControl()
}

function isValidPrefs(v: unknown): v is CookiePreferences {
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof (v as CookiePreferences).analytics === 'boolean' &&
    typeof (v as CookiePreferences).marketing === 'boolean'
  )
}

function parse(raw: string | null | undefined): CookiePreferences | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw)
    return isValidPrefs(v) ? { ...v, necessary: true } : null
  } catch {
    return null
  }
}

/** The visitor's saved choice, from localStorage with a cookie fallback. */
export function readStoredConsent(): CookiePreferences | null {
  try {
    const fromStorage = parse(localStorage.getItem(CONSENT_KEY))
    if (fromStorage) return fromStorage
  } catch {
    /* storage blocked */
  }
  try {
    const match = document.cookie.match(/(?:^|;\s*)cookie-consent=([^;]+)/)
    if (match) return parse(decodeURIComponent(match[1]))
  } catch {
    /* ignore */
  }
  return null
}

/** Whether GA4 and the conversion events may run for this visitor right now. */
export function effectiveAnalyticsConsent(): boolean {
  const stored = readStoredConsent()
  return stored ? stored.analytics : defaultAnalyticsConsent()
}

// Consent Mode reads the `arguments` object, not a plain array, so this must
// be a regular function rather than an arrow function.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

/**
 * Tell GTM the visitor's consent state.
 *
 * - `consent_update` with `analytics_consent` drives the Google Tag (GA4).
 * - `analytics_consent_explicit` is `granted` only after the visitor chose to
 *   allow analytics, and drives Microsoft Clarity.
 * - The Consent Mode v2 update keeps all ad signals denied (the site runs no ads).
 */
export function pushConsentState(analytics: boolean, explicit: boolean) {
  if (typeof window === 'undefined') return
  const state = analytics ? 'granted' : 'denied'
  gtag('consent', 'update', {
    analytics_storage: state,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'consent_update',
    analytics_consent: state,
    analytics_consent_explicit: analytics && explicit ? 'granted' : 'denied',
    marketing_consent: 'denied',
  })
}
