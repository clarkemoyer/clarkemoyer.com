import SmsLink from '@/components/SmsLink'
import type { Metadata } from 'next'
import Link from 'next/link'
import { breadcrumbSchema, SchemaScript } from '@/lib/schema'
import { TEXT_NUMBER_DISPLAY, CONTACT_EMAIL } from '@/lib/contact'

export const metadata: Metadata = {
  alternates: { canonical: '/sms-terms/' },
  title: 'SMS Terms',
  description:
    'Terms for texting Clarke Moyer: what the messages are, how often they come, and how to opt out with STOP or get help with HELP.',
  openGraph: {
    title: 'SMS Terms | Clarke Moyer',
    description:
      'Terms for texting Clarke Moyer: what the messages are, how often they come, and how to opt out with STOP or get help with HELP.',
    type: 'website',
    url: '/sms-terms/',
  },
}

export default function SmsTermsPage() {
  return (
    <>
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'SMS Terms', url: '/sms-terms/' },
        ])}
      />
      <section className="relative bg-gray-900 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm mb-4">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>
            {' / '}SMS Terms
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4">SMS Terms</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Texting Clarke Moyer</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-lg">
          <h2>Who sends the messages</h2>
          <p>
            Texts to and from <SmsLink draft="smsSupport">{TEXT_NUMBER_DISPLAY}</SmsLink> are sent
            by Clarke Moyer (Moyer Management).
          </p>

          <h2>What the messages are about</h2>
          <p>
            Conversations you start about Walk and Talk consulting and other work with Clarke:
            questions about fit, scheduling, payment links, session reminders, trigger topics and
            follow-ups between sessions.
          </p>

          <h2>Consent</h2>
          <p>
            When you text this number, you agree to receive replies about your conversation.
            Agreeing to texts is not a condition of buying anything.
          </p>

          <h2>How often</h2>
          <p>Message frequency varies with your conversation. Message and data rates may apply.</p>

          <h2>Opting out and help</h2>
          <p>
            Reply <strong>STOP</strong> to stop receiving texts. STOP, QUIT, END, REVOKE, OPT OUT,
            CANCEL and UNSUBSCRIBE all work, as does any other clear request to stop. You will get
            one message confirming the opt-out. Reply <strong>START</strong> to opt back in.
          </p>
          <p>
            Reply <strong>HELP</strong> for help, or email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>

          <h2>Automated messages</h2>
          <p>
            AI tools are used to help read and draft messages. A message sent without Clarke
            reviewing it says that it is automated.
          </p>

          <h2>Carriers</h2>
          <p>Carriers are not liable for delayed or undelivered messages.</p>

          <h2>Privacy</h2>
          <p>
            Mobile numbers and text messaging consent are not shared with third parties or
            affiliates for their marketing. See the{' '}
            <Link href="/privacy-policy/">Privacy Policy</Link> for how information is handled.
          </p>

          <div className="not-prose mt-10 text-center">
            <Link href="/walk-and-talk/" className="text-blue-600 hover:underline font-medium">
              ← Walk and Talk
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
