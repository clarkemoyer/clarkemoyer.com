import type { Metadata } from 'next'
import Link from 'next/link'
import { SMS_HREF } from '@/lib/contact'

const description =
  'Work through what has to be ready before your next technology rollout. Four one-hour Walk and Talk sessions with Clarke Moyer for $3,000 total.'

export const metadata: Metadata = {
  title: 'Technology Rollout Readiness | Walk and Talk',
  description,
  alternates: { canonical: '/walk-and-talk/readiness/' },
  robots: { index: false, follow: true },
}

const readiness = [
  {
    title: 'Can it connect?',
    text: 'Which systems must it work with, and can it get the data and access it needs?',
  },
  {
    title: 'Can you run it?',
    text: 'What will it take to support, secure, and maintain it in production?',
  },
  {
    title: 'Can the team adopt it?',
    text: 'What changes in the work, who owns the change, and what has to happen first?',
  },
]

function TextClarke({ placement }: { placement: 'hero' | 'offer' }) {
  const dark = placement === 'hero'
  const color = dark
    ? 'bg-white text-slate-950 hover:bg-sky-100'
    : 'bg-slate-900 text-white hover:bg-slate-800'
  return (
    <>
      <a
        href={SMS_HREF}
        data-readiness-cta={placement}
        className={`inline-flex min-h-12 items-center rounded-lg px-5 py-3 font-bold focus-visible:outline-2 focus-visible:outline-offset-4 ${color}`}
      >
        Text Clarke about your rollout
      </a>
      <p className={`mt-3 text-sm ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        Message and data rates may apply. Reply STOP to opt out, HELP for help.{' '}
        <Link href="/sms-terms/" className="underline">
          SMS terms
        </Link>
      </p>
    </>
  )
}

export default function ReadinessLandingPage() {
  return (
    <>
      <section className="bg-slate-950 px-4 pb-12 pt-28 text-white sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-sm font-semibold tracking-wide text-sky-200">
            Walk and Talk with Clarke Moyer
          </p>
          <h1 className="max-w-3xl text-4xl leading-tight font-bold sm:text-5xl">
            Find what could hold up your rollout before you commit.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
            A platform can look right on paper and still be hard to run. Bring one technology
            decision. We’ll work through what has to be ready, what’s missing, and what to fix
            first.
          </p>
          <p className="mt-5 font-semibold text-white">
            Four one-hour sessions. $3,000 total, with $750 to book the first hour.
          </p>
          <div className="mt-6">
            <TextClarke placement="hero" />
          </div>
        </div>
      </section>

      <section aria-labelledby="readiness-heading" className="bg-white px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 id="readiness-heading" className="text-2xl font-bold text-slate-950 sm:text-3xl">
            Check what the rollout depends on
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {readiness.map(({ title, text }) => (
              <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-slate-700">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-slate-700">
            In my Penn State DBA research, 36.5% of 200 surveyed leaders put integration with legacy
            systems among their top three adoption barriers. That’s one reason I start with what the
            new technology needs to work alongside.{' '}
            <a
              href="https://technologyadoptionbarriers.org/results/"
              className="font-medium underline"
            >
              See the TABS research
            </a>
            .
          </p>
        </div>
      </section>

      <section
        aria-labelledby="offer-heading"
        className="border-t border-slate-200 bg-slate-50 px-4 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-4xl">
          <h2 id="offer-heading" className="text-2xl font-bold text-slate-950 sm:text-3xl">
            What you’re paying for
          </h2>
          <p className="mt-4 max-w-3xl text-slate-700">
            Walk and Talk is my only paid product. We walk separately and talk by phone. In the
            first session, we narrow the decision and identify what to check. Later sessions give
            you room to act, bring back what you learned, and decide what’s next. I record and
            transcribe sessions in Microsoft Teams and send notes with decisions and next steps.
          </p>
          <dl className="my-6 max-w-2xl space-y-3 rounded-xl border border-slate-200 bg-white p-5">
            <div>
              <dt className="font-bold text-slate-950">$3,000 total for four one-hour sessions</dt>
              <dd className="text-slate-700">The first $750 counts toward the total.</dd>
            </div>
            <div>
              <dt className="font-bold text-slate-950">$2,250 balance before session two</dt>
              <dd className="text-slate-700">Plan for at least one session a month.</dd>
            </div>
          </dl>
          <p className="mb-4 max-w-2xl text-slate-700">
            Text me the decision you’re facing, without confidential details. I’ll ask a few
            questions to see if it’s a fit and explain payment and booking before you commit.
          </p>
          <TextClarke placement="offer" />
          <p className="mt-5 text-sm text-slate-700">
            <Link href="/walk-and-talk/" className="underline">
              More about the Walk and Talk format
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
