'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Link from 'next/link'
// GA fires via GTM — no direct script import needed

import {
  type CookiePreferences,
  defaultAnalyticsConsent,
  hasGlobalPrivacyControl,
  isOptInRegion,
  pushConsentState,
  readStoredConsent,
} from '@/lib/consent'

const DEFAULT_PREFS: CookiePreferences = { necessary: true, analytics: false, marketing: false }

// Note: marketing cookies are not currently used on this site.
// The marketing field is retained in the data model for forward-compatibility
// but the toggle is hidden from the UI.

/** Always force necessary=true */
function normalize(prefs: CookiePreferences): CookiePreferences {
  return { ...prefs, necessary: true }
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFS)
  const [savedBackup, setSavedBackup] = useState<CookiePreferences>(DEFAULT_PREFS)
  const [optIn, setOptIn] = useState(true)
  const [gpc, setGpc] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const FOCUSABLE = 'button, [href], input, [tabindex]:not([tabindex="-1"])'

  const persistConsent = useCallback((prefs: CookiePreferences) => {
    const val = encodeURIComponent(JSON.stringify(prefs))
    const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : ''
    document.cookie = `cookie-consent=${val}; path=/; max-age=31536000; SameSite=Lax${secure}`
    try { localStorage.setItem('cookie-consent', JSON.stringify(prefs)) } catch { /* ignore */ }
    window.dispatchEvent(new Event('cookie-consent-updated'))
  }, [])

  const applyAnalytics = useCallback((prefs: CookiePreferences) => {
    // A saved choice is always explicit, so Clarity follows it too.
    pushConsentState(prefs.analytics, true)
  }, [])

  const handleCancelPreferences = useCallback(() => {
    setPreferences(savedBackup)
    setShowPreferences(false)
    // If banner wasn't showing before they opened preferences from footer, hide it again
    if (!bannerWasVisibleRef.current) setShowBanner(false)
  }, [savedBackup])

  // Track whether banner was already visible when preferences were opened from footer
  const bannerWasVisibleRef = useRef(false)

  // On mount: check stored consent
  useEffect(() => {
    const stored = readStoredConsent()
    if (stored) {
      // Stored cookie consent is external browser state; hydrate React state once on mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreferences(stored)
      setSavedBackup(stored)
      persistConsent(stored)
      applyAnalytics(stored)
    } else {
      // No choice yet: opt-in regions start with analytics off; elsewhere GA4
      // runs by default unless the browser sends Global Privacy Control.
      const defaultOn = defaultAnalyticsConsent()
      setOptIn(isOptInRegion())
      setGpc(hasGlobalPrivacyControl())
      setPreferences({ ...DEFAULT_PREFS, analytics: defaultOn })
      setSavedBackup({ ...DEFAULT_PREFS, analytics: defaultOn })
      pushConsentState(defaultOn, false)
      setShowBanner(true)
    }
    return () => { delete window.openCookiePreferences }
  }, [persistConsent, applyAnalytics])

  // Register openCookiePreferences separately so it reads current preferences via ref
  const preferencesRef = useRef(preferences)
  useEffect(() => { preferencesRef.current = preferences }, [preferences])

  useEffect(() => {
    window.openCookiePreferences = () => {
      bannerWasVisibleRef.current = showBanner
      setSavedBackup(preferencesRef.current)
      setShowBanner(true)
      setShowPreferences(true)
    }
  }) // re-register every render so showBanner is current

  // Focus trap for modal
  useEffect(() => {
    if (!showPreferences || !modalRef.current) return
    previousFocusRef.current = document.activeElement as HTMLElement
    const modal = modalRef.current
    const getFocusable = () => Array.from(modal.querySelectorAll<HTMLElement>(FOCUSABLE))
    getFocusable()[0]?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { handleCancelPreferences(); return }
      if (e.key !== 'Tab') return
      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus() }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [showPreferences, handleCancelPreferences])

  const saveAndClose = useCallback((prefs: CookiePreferences) => {
    const normalized = normalize(prefs)
    persistConsent(normalized)
    applyAnalytics(normalized)
    setPreferences(normalized)
    setSavedBackup(normalized)
    setShowBanner(false)
    setShowPreferences(false)
  }, [persistConsent, applyAnalytics])

  const handleAcceptAll = () => saveAndClose({ necessary: true, analytics: true, marketing: false })
  const handleDeclineAll = () => saveAndClose({ necessary: true, analytics: false, marketing: false })
  const handleSavePreferences = () => saveAndClose(preferences)
  const handleCustomize = useCallback(() => {
    // Track whether the banner was visible before opening the modal so Cancel can restore it.
    // eslint-disable-next-line react-hooks/immutability
    bannerWasVisibleRef.current = true
    setSavedBackup(preferences)
    setShowPreferences(true)
  }, [preferences])

  const modal = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
      onClick={(e) => { if (e.target === e.currentTarget) handleCancelPreferences() }}
    >
      <div ref={modalRef} className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 id="cookie-prefs-title" className="text-2xl font-bold text-gray-900 mb-4">Cookie Preferences</h2>
          <p className="text-gray-600 mb-6">Choose which cookies you allow. Necessary cookies cannot be disabled.</p>
          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Necessary Cookies</h3>
              <span className="text-sm text-gray-500">Always Active</span>
            </div>
            <p className="text-sm text-gray-600">Essential for the site to function. Includes your cookie preference storage.</p>
          </div>
          <div className="mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-semibold text-gray-900">Analytics Cookies</h3>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={preferences.analytics} onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })} className="sr-only peer" aria-label="Enable analytics cookies" />
                <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            <p className="text-sm text-gray-600">Helps understand how visitors use the site. Uses Google Analytics 4 and Microsoft Clarity (anonymized session recordings), loaded via Google Tag Manager. Turning this off opts you out of both. No data is sold or used for advertising.</p>
          </div>
          {/* Marketing cookies toggle intentionally omitted: no marketing/retargeting tracking is active on this site */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button onClick={handleSavePreferences} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Save Preferences</button>
            <button onClick={handleCancelPreferences} className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  )

  const banner = (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-gray-200 shadow-2xl" role="region" aria-label="Cookie consent notice">
      <div className="max-w-7xl mx-auto p-3 sm:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-2 sm:gap-4">
          <div className="flex-1">
            <h3 className="text-sm font-bold text-gray-900 mb-1 sm:text-lg sm:mb-2">We Value Your Privacy</h3>
            <p className="text-xs text-gray-600 mb-1 sm:text-sm sm:mb-3">
              {optIn
                ? 'We use cookies to improve your experience and analyze traffic. Accept all, decline non-essential cookies, or customize your preferences.'
                : gpc
                  ? 'Your browser sent a Global Privacy Control signal, so analytics are off. Accept All turns on Google Analytics and Microsoft Clarity session recordings.'
                  : 'We use Google Analytics to see which pages help visitors. Decline All opts you out. Accept All also allows Microsoft Clarity session recordings. We never sell your data.'}
            </p>
            <div className="flex items-center gap-4 text-[11px] text-gray-500 sm:text-xs">
              <Link href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link>
              <Link href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</Link>
            </div>
          </div>
          <div className="grid w-full grid-cols-3 gap-2 md:flex md:w-auto">
            <button onClick={handleDeclineAll} className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-[11px] whitespace-nowrap sm:px-6 sm:py-2.5 sm:text-sm">Decline All</button>
            <button onClick={handleCustomize} className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-[11px] whitespace-nowrap sm:px-6 sm:py-2.5 sm:text-sm">Customize</button>
            <button onClick={handleAcceptAll} className="px-3 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-[11px] whitespace-nowrap sm:px-6 sm:py-2.5 sm:text-sm">Accept All</button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {showBanner && (showPreferences ? modal : banner)}
    </>
  )
}
