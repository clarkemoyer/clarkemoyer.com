import type { Metadata } from 'next'
import CookiePreferencesButton from '@/components/cookie-preferences-button'

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy/' },
  title: 'Cookie Policy',
  description:
    'How clarkemoyer.com uses cookies for analytics and site features, and how to change your cookie preferences.',
}

const LAST_UPDATED = 'December 2026'

export default function CookiePolicy() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-6 py-16 mt-20">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Cookie Policy</h1>
        <p className="text-sm text-gray-500 mb-8">
          <em>Last Updated: {LAST_UPDATED}</em>
        </p>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900">1. What Are Cookies?</h2>
            <p className="text-gray-700">
              Cookies are small text files placed on your device when you visit a website. They help
              the site remember your preferences and understand how you use it. Cookies can be
              &quot;persistent&quot; (remain until they expire or are deleted) or
              &quot;session&quot; (deleted when you close your browser).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">2. How This Site Uses Cookies</h2>
            <p className="text-gray-700">
              This site uses cookies to store your privacy choice and to analyze traffic. Whether
              analytics cookies are set before you choose depends on your region: visitors in the
              European Economic Area, United Kingdom and Switzerland are opt-in; elsewhere, Google
              Analytics runs by default and you can opt out. Microsoft Clarity runs only after you
              choose &quot;Accept All&quot;. A Global Privacy Control signal is treated as an
              opt-out. See section 5 of the{' '}
              <a href="/privacy-policy" className="text-blue-600 hover:underline">
                Privacy Policy
              </a>{' '}
              for details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">3. Types of Cookies</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>
                <strong>Necessary:</strong> Required for the site to function (e.g. storing your
                consent choice). Always active.
              </li>
              <li>
                <strong>Analytics:</strong> Help understand how visitors use the site (Google
                Analytics, Microsoft Clarity). Region-dependent, as described above.
              </li>
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-700 border-collapse mt-4">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 border border-gray-200 font-semibold">
                      Cookie or storage
                    </th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">Set by</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">Lasts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-gray-200">
                      <code>cookie-consent</code> (cookie and local storage)
                    </td>
                    <td className="p-3 border border-gray-200">This site</td>
                    <td className="p-3 border border-gray-200">
                      Remembers your privacy choice (necessary)
                    </td>
                    <td className="p-3 border border-gray-200">1 year</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 border border-gray-200">
                      <code>_ga</code>, <code>_ga_*</code>
                    </td>
                    <td className="p-3 border border-gray-200">Google Analytics</td>
                    <td className="p-3 border border-gray-200">
                      Distinguishes visitors and sessions
                    </td>
                    <td className="p-3 border border-gray-200">Up to 2 years</td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-200">
                      <code>_clck</code>, <code>_clsk</code>, <code>CLID</code>, <code>MUID</code>
                    </td>
                    <td className="p-3 border border-gray-200">Microsoft Clarity</td>
                    <td className="p-3 border border-gray-200">
                      Links pages viewed in one session for replays and heatmaps
                    </td>
                    <td className="p-3 border border-gray-200">1 day to 1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">4. Managing Your Preferences</h2>
            <p className="text-gray-700">
              Change your choice at any time:{' '}
              <CookiePreferencesButton className="text-blue-600 hover:underline" />. You can also
              clear your browser&apos;s local storage and cookies to reset it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">5. Contact</h2>
            <p className="text-gray-700">
              Questions? Contact Clarke Moyer via{' '}
              <a
                href="https://www.linkedin.com/in/clarkemoyer"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
