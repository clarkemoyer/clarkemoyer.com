'use client'

interface CookiePreferencesButtonProps {
  className?: string
}

/**
 * Footer link that reopens the cookie preferences dialog. Always visible, so
 * visitors who never saw or answered the banner can still opt out.
 */
export default function CookiePreferencesButton({ className }: CookiePreferencesButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.openCookiePreferences?.()}
      className={className ?? 'text-gray-500 hover:text-gray-700 text-sm underline'}
    >
      Your Privacy Choices
    </button>
  )
}
