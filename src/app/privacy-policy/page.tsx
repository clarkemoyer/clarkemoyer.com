import { TEXT_NUMBER_DISPLAY } from '@/lib/contact'
import SmsLink from '@/components/SmsLink'
import type { Metadata } from 'next'
import Link from 'next/link'
import CookiePreferencesButton from '@/components/cookie-preferences-button'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for clarkemoyer.com: what information the site collects, how it is used, and the choices visitors have.',
  alternates: { canonical: '/privacy-policy/' },
}

const EFFECTIVE_DATE = 'December 1, 2026'

export default function PrivacyPolicy() {
  return (
    <>
      <div className="max-w-4xl mx-auto px-6 py-16 mt-20">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">
          <em>Effective Date: {EFFECTIVE_DATE}</em>
        </p>

        <div className="prose prose-gray max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900">1. Overview</h2>
            <p className="text-gray-700">
              This is the personal and professional website of Clarke Moyer at{' '}
              <a
                href="https://clarkemoyer.com"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                clarkemoyer.com
              </a>
              . The site offers information about Clarke&apos;s background, writing, and paid
              consulting services (Walk and Talk). This policy explains what data is collected, by
              whom, and how it is used. Plain language is the goal — no boilerplate walls.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">2. What This Site Does NOT Collect</h2>
            <p className="text-gray-700">
              This website has no contact forms. It does not collect your name, email address, or
              any other personal information directly. There is no account system, no newsletter
              signup, and no login.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>
                <strong>Text messages to (520) 222-8104</strong> — not collected by this website.
                Texts are handled by Clarke&apos;s phone and messaging services, and AI tools may
                help with them (see section 4). Mobile numbers and text messaging consent are not
                shared with third parties or affiliates for their marketing. See the{' '}
                <Link href="/sms-terms/" className="text-blue-600 hover:underline">
                  SMS Terms
                </Link>
                .
              </li>
              <li>
                <strong>LinkedIn messages or connection requests</strong> — governed by{' '}
                <a
                  href="https://www.linkedin.com/legal/privacy-policy"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn&apos;s Privacy Policy
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">3. Walk and Talk Consulting</h2>
            <p className="text-gray-700">
              Walk and Talk is a paid consulting service. Here is how data flows through that
              process:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>
                <strong>
                  Booking and payment data (name, email, phone, scheduling and payment details)
                </strong>{' '}
                — collected through the booking, messaging and payment services Clarke uses, not by
                this website. Each service handles that data under its own privacy policy.
              </li>
              <li>
                <strong>Call recording and transcription</strong> — Walk and Talk sessions are held
                on Microsoft Teams, which records and transcribes the call.
              </li>
              <li>
                <strong>Notes and summaries</strong> — recordings and transcripts are used with AI
                tools to produce session notes, summaries and follow-up items (see section 4).
              </li>
            </ul>
            <p className="text-gray-700 mt-2">
              By booking a Walk and Talk session, you consent to the call being recorded and
              transcribed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">4. How AI Tools Are Used</h2>
            <p className="text-gray-700">
              Clarke uses artificial intelligence (AI) tools across all of his workflows and
              business processes. If you contact Clarke, book a session, or work with him, assume
              that AI tools may help process what you share. In practice that includes:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li>
                <strong>Replies and messages</strong> — AI may answer a first text from a new
                contact, and may draft replies to texts and emails, including scheduling and
                follow-ups.
              </li>
              <li>
                <strong>Sessions and notes</strong> — AI transcribes and summarizes Walk and Talk
                sessions and meetings, and organizes notes, topics, and action items.
              </li>
              <li>
                <strong>Client records and payments</strong> — AI helps keep contact and client
                records (CRM) up to date, track bookings and payments, and prepare follow-up tasks.
              </li>
              <li>
                <strong>Analytics</strong> — AI helps analyze site traffic and conversion data (see
                section 5) to decide what to improve.
              </li>
              <li>
                <strong>Content and this website</strong> — AI assists with research, writing,
                editing, and building the pages and code of this site.
              </li>
            </ul>
            <p className="text-gray-700 mt-2">
              These tools come from multiple AI providers, and the AI features built into the other
              services Clarke uses. Information you share may be sent to them to carry out these
              tasks, and each provider handles it under its own terms. When a text or message is
              sent automatically by an AI assistant without Clarke reviewing it, it identifies
              itself as automated.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">5. Analytics</h2>
            <p className="text-gray-700">
              This site uses Google Analytics 4 (GA4) and Microsoft Clarity, loaded via Google Tag
              Manager (GTM). GA4 records which pages are visited, general location (country/region),
              device type, referral source, and clicks on booking, contact, affiliate and referral
              links. Clarity records anonymized session replays and heatmaps showing how pages are
              used, with form inputs masked. Neither is used for advertising, and IP addresses are
              not stored in GA4.
            </p>
            <p className="text-gray-700 mt-2">
              <strong>When analytics run depends on where you are:</strong>
            </p>
            <ul className="list-disc pl-6 text-gray-700">
              <li>
                <strong>European Economic Area, United Kingdom and Switzerland:</strong> nothing
                runs until you choose &quot;Accept All&quot; (or turn analytics on under
                &quot;Customize&quot;).
              </li>
              <li>
                <strong>Everywhere else, including the United States:</strong> GA4 runs by default
                and you can opt out at any time with &quot;Decline All&quot;. Microsoft Clarity runs
                only after you choose &quot;Accept All&quot;.
              </li>
              <li>
                <strong>Global Privacy Control:</strong> if your browser sends a GPC signal, it is
                treated as an opt-out and analytics stay off unless you turn them on.
              </li>
            </ul>
            <p className="text-gray-700 mt-2">
              Your region is estimated from your browser&apos;s time zone, because this site has no
              server that looks up your location. If you appear to be in Europe, you get the opt-in
              version. The site tells Google your choice through Google Consent Mode, with all
              advertising signals turned off. Change your choice at any time with the &quot;Your
              Privacy Choices&quot; link below or in the site footer.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">6. Cookies</h2>
            <p className="text-gray-700">
              See the{' '}
              <a href="/cookie-policy" className="text-blue-600 hover:underline">
                Cookie Policy
              </a>{' '}
              for full details, including the cookies each service sets. In short: necessary cookies
              store your choice; analytics cookies follow the rules in section 5.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">7. Affiliate Links</h2>
            <p className="text-gray-700">
              Some links on this site are Amazon affiliate links (tag: <code>clarkemoyer-20</code>).
              If you click an affiliate link and make a purchase, Clarke may earn a small commission
              at no extra cost to you. Affiliate links are disclosed in accordance with FTC
              guidelines — see the{' '}
              <a href="/affiliate-disclosure" className="text-blue-600 hover:underline">
                Affiliate Disclosure
              </a>{' '}
              for more detail.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">8. Third-Party Services Summary</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-gray-700 border-collapse mt-2">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 border border-gray-200 font-semibold">Service</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">Purpose</th>
                    <th className="text-left p-3 border border-gray-200 font-semibold">
                      Data Handled By
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-gray-200">Microsoft Bookings</td>
                    <td className="p-3 border border-gray-200">Consulting scheduling</td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://www.microsoft.com/en-us/trust-center/privacy"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Microsoft
                      </a>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 border border-gray-200">Microsoft Teams</td>
                    <td className="p-3 border border-gray-200">Call recording and transcription</td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://www.microsoft.com/en-us/trust-center/privacy"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Microsoft
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-200">AI tools (multiple providers)</td>
                    <td className="p-3 border border-gray-200">
                      Drafting, replies, summaries, notes, CRM and analysis (see section 4)
                    </td>
                    <td className="p-3 border border-gray-200">
                      Each AI provider, under its own terms
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 border border-gray-200">Google Analytics 4 (via GTM)</td>
                    <td className="p-3 border border-gray-200">
                      Site traffic and conversion analytics (see section 5)
                    </td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://policies.google.com/privacy"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-200">Microsoft Clarity (via GTM)</td>
                    <td className="p-3 border border-gray-200">
                      Session replays and heatmaps (only after Accept All)
                    </td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://privacy.microsoft.com/privacystatement"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Microsoft
                      </a>
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="p-3 border border-gray-200">Amazon Associates</td>
                    <td className="p-3 border border-gray-200">Affiliate links (disclosed)</td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Amazon
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 border border-gray-200">Free For Charity</td>
                    <td className="p-3 border border-gray-200">
                      Nonprofit referrals (separate site)
                    </td>
                    <td className="p-3 border border-gray-200">
                      <a
                        href="https://freeforcharity.org"
                        className="text-blue-600 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        freeforcharity.org
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">9. Your Rights and Choices</h2>
            <p className="text-gray-700">
              You can change your analytics choice at any time:{' '}
              <CookiePreferencesButton className="text-blue-600 hover:underline" />. Clearing your
              browser storage also removes a saved choice. For data held by Microsoft (Bookings,
              Teams, Clarity) or Google (Analytics), you can also contact those services through
              their privacy portals.
            </p>
            <p className="text-gray-700 mt-2">
              <strong>
                US state privacy rights (including California, Colorado, Connecticut, Virginia and
                others):
              </strong>{' '}
              this site does not sell personal information, does not share it for cross-context
              behavioral advertising, and does not use it for targeted advertising. You can opt out
              of analytics with the link above or by sending a Global Privacy Control signal, which
              is honored automatically. To ask what data relates to you, or to request correction or
              deletion, contact Clarke using the details below. Requests are answered within 45
              days, and you will not be treated differently for making one.
            </p>
            <p className="text-gray-700 mt-2">
              <strong>EEA, UK and Switzerland:</strong> analytics run only with your consent, which
              you can withdraw at any time with the link above. You have the right to access,
              correct, erase or restrict processing of your data, to object, and to complain to your
              local data protection authority.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900">10. Contact</h2>
            <p className="text-gray-700">
              Questions about this policy? Reach Clarke via{' '}
              <a
                href="https://www.linkedin.com/in/clarkemoyer"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>{' '}
              or text{' '}
              <SmsLink draft="privacy" className="text-blue-600 hover:underline">
                {TEXT_NUMBER_DISPLAY}
              </SmsLink>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
