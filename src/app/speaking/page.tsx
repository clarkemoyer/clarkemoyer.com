import SmsLink from '@/components/SmsLink'
import type { Metadata } from 'next'
import Link from 'next/link'
import { TEXT_NUMBER_DISPLAY } from '@/lib/contact'
import { breadcrumbSchema, SchemaScript } from '@/lib/schema'

const description =
  'Clarke Moyer speaks about technology adoption and rollout readiness. Text Clarke about a keynote, breakout session, or leadership workshop.'

export const metadata: Metadata = {
  title: 'Speaking Engagements',
  description,
  alternates: { canonical: '/speaking/' },
  openGraph: { title: 'Speaking Engagements | Clarke Moyer', description, url: '/speaking/' },
}

export default function SpeakingPage() {
  return (
    <>
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Speaking', url: '/speaking/' },
        ])}
      />
      <section className="bg-gray-900 px-4 pt-32 pb-14 text-white sm:pt-36">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-200">
            Speaking engagements
          </p>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            What has to be ready before technology can stick?
          </h1>
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-gray-200">
            Clarke Moyer speaks with leaders about what gets in the way of technology adoption, from
            legacy integrations and data access to how teams take ownership after launch.
          </p>
          <SmsLink
            className="inline-flex min-h-12 items-center rounded-lg bg-white px-5 py-3 font-bold text-gray-900 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-4"
            draft="speaking"
          >
            Text Clarke about speaking
          </SmsLink>
          <p className="mt-4 text-sm text-gray-300">
            Text{' '}
            <SmsLink className="font-semibold underline" draft="speaking">
              {TEXT_NUMBER_DISPLAY}
            </SmsLink>{' '}
            with your event, date, and audience. If your app opens a blank message, add those
            details yourself.
          </p>
          <p className="mt-2 text-xs text-gray-300">
            Message and data rates may apply. Reply STOP to opt out, HELP for help.{' '}
            <Link className="underline" href="/sms-terms/">
              SMS terms
            </Link>
          </p>
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:py-16" aria-labelledby="formats">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-900" id="formats">
            Event formats
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-gray-700">
            <li>Industry conference keynotes and breakout sessions</li>
            <li>Leadership team workshops</li>
            <li>Company offsites and executive retreats</li>
          </ul>
          <p className="mt-6 leading-relaxed text-gray-700">
            Clarke’s work draws on the{' '}
            <Link className="font-medium underline" href="/tabs/">
              Technology Adoption Barriers Survey
            </Link>
            , which grew out of his DBA research at Penn State Smeal. For retreats, he typically
            works with leadership teams he already knows.
          </p>
        </div>
      </section>
    </>
  )
}
