import SmsLink from '@/components/SmsLink'
import type { Metadata } from 'next'
import Link from 'next/link'
import { TEXT_NUMBER_DISPLAY } from '@/lib/contact'
import { breadcrumbSchema, SchemaScript } from '@/lib/schema'

const description =
  'Walk and Talk is Clarke Moyer’s only paid product: four one-hour technology consulting sessions for $3,000 total, starting with $750 for the first hour.'

export const metadata: Metadata = {
  title: 'Walk and Talk Pricing',
  description,
  alternates: { canonical: '/pricing/' },
  openGraph: { title: 'Walk and Talk Pricing', description, url: '/pricing/' },
}

export default function PricingPage() {
  return (
    <>
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Pricing', url: '/pricing/' },
        ])}
      />
      <section className="bg-gray-900 px-4 pb-14 pt-32 text-white sm:pt-36">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-300">
            One paid product
          </p>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">Walk and Talk pricing</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-gray-200">
            Four one-hour conversations with Clarke Moyer to work through a technology decision:
            what has to be true to roll it out, what’s missing, and what to fix first. No slides or
            laptops. You both walk and talk by phone.
          </p>
        </div>
      </section>

      <section aria-labelledby="price-heading" className="bg-gray-50 px-4 py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 id="price-heading" className="text-2xl font-bold text-gray-900">
              Four one-hour sessions
            </h2>
            <p className="mt-3 text-5xl font-extrabold text-gray-900">
              $3,000 <span className="text-lg font-medium text-gray-600">total</span>
            </p>
            <p className="mt-2 text-gray-700">$750 per hour, with a four-hour minimum.</p>
            <dl className="mt-6 space-y-4 border-t border-gray-200 pt-5">
              <div>
                <dt className="font-semibold text-gray-900">$750 to book your first hour</dt>
                <dd className="text-gray-700">This payment counts toward the $3,000 total.</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">$2,250 before the second session</dt>
                <dd className="text-gray-700">That is the remaining balance for the block.</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-gray-700">
              Plan on at least one session a month. The four sessions typically span about three
              months.
            </p>
          </div>

          <div className="self-start pt-1">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">Why four hours?</h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              A technology decision rarely ends with choosing a tool. The first conversation can
              narrow the question. The later sessions give you time to act, see what gets in the
              way, and come back with what you learned.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Before you buy or roll out new technology, look at what has to support it: access,
              data, integrations with existing systems, and who will run it day to day. Bring one
              decision to each session, whether it’s a cloud move, a platform replacement, or an AI
              pilot.
            </p>
            <p className="leading-relaxed text-gray-700">
              Sessions are recorded and transcribed in Microsoft Teams. You receive notes with
              decisions and next steps, so you don’t have to reconstruct the conversation later.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="start-heading" className="bg-white px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 id="start-heading" className="mb-3 text-2xl font-bold text-gray-900">
            Start with a text
          </h2>
          <p className="mb-5 max-w-2xl leading-relaxed text-gray-700">
            Tell me what you’re working on. I’ll ask a few questions to see if Walk and Talk is a
            fit before you book.
          </p>
          <SmsLink
            draft="walkAndTalk"
            className="inline-flex min-h-11 items-center rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-700"
          >
            Text Clarke at {TEXT_NUMBER_DISPLAY}
          </SmsLink>
          <p className="mt-3 text-xs text-gray-600">
            Message and data rates may apply. Reply STOP to opt out, HELP for help.{' '}
            <Link href="/sms-terms/" className="underline">
              SMS terms
            </Link>
          </p>
          <p className="mt-5 text-gray-700">
            Prefer to choose a time online?{' '}
            <Link href="/walk-and-talk/#online-booking" className="font-medium underline">
              See the online booking option
            </Link>
            .
          </p>
          <p className="mt-6 border-t border-gray-200 pt-5 text-gray-700">
            The guides and research on this site are free to read. Registered 501(c)(3) nonprofits
            can access Walk and Talk at no cost through{' '}
            <a href="https://freeforcharity.org/" className="font-medium underline">
              Free For Charity
            </a>
            .
          </p>
        </div>
      </section>
    </>
  )
}
