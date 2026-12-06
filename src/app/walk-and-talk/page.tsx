import type { Metadata } from 'next'
import Link from 'next/link'
import { walkAndTalkServiceSchema, breadcrumbSchema, SchemaScript } from '@/lib/schema'
import { SMS_HREF, TEXT_NUMBER_DISPLAY, CONTACT_EMAIL } from '@/lib/contact'

const DESCRIPTION =
  'Walk and Talk with Clarke Moyer: technology consulting as a phone call on a walk. No laptops, no slides. Four hours for $3,000, starting with one hour. Text Clarke to start.'

export const metadata: Metadata = {
  title: 'Walk and Talk Consulting',
  description: DESCRIPTION,
  openGraph: {
    title: 'Walk and Talk Consulting | Clarke Moyer',
    description: DESCRIPTION,
    type: 'website',
    url: '/walk-and-talk/',
    images: [
      {
        url: '/og/walk-and-talk.png',
        width: 1200,
        height: 630,
        alt: 'Walk and Talk Consulting with Clarke Moyer',
      },
    ],
  },
}

// Secondary path for people who would rather pick a time online than text.
const BOOK_FIRST_HOUR =
  'https://outlook.office.com/bookwithme/user/6a2b9209a2654d8e9f83499a2218eec3@moyermanagement.com/meetingtype/iidM9O3-JkOFO5c_F3ZpVg2?anonymous&ismsaljsauthenabled&ep=mLinkFromTile'

const STEPS = [
  {
    n: '01',
    title: 'Text Clarke',
    body: 'Say what you are working on. You will get a few questions back to make sure Walk and Talk is the right fit.',
  },
  {
    n: '02',
    title: 'Book the first hour',
    body: 'Pick a time and pay for the first hour ($750). That hour starts your four-hour block.',
  },
  {
    n: '03',
    title: 'Pick a trigger topic',
    body: 'Before each session, choose the one problem you most want to work through. Send questions and context by text ahead of time.',
  },
  {
    n: '04',
    title: 'Walk and talk',
    body: 'At the scheduled time, both of you step outside and call in. No laptop, no slides. The conversation goes where it needs to go.',
  },
  {
    n: '05',
    title: 'Notes and follow-up',
    body: 'Sessions are recorded and transcribed in Microsoft Teams, and you receive notes with decisions and next steps. Text Clarke between sessions with follow-ups and your next trigger topic.',
  },
]

const TOPICS = [
  'Technology adoption barriers and implementation failures',
  'AI strategy: what to actually implement vs. what to ignore',
  'Cloud and infrastructure modernization',
  'Security posture and compliance in regulated environments',
  'DoD, government contractor, and public sector technology challenges',
  'Program and portfolio management for technology organizations',
  'Building internal technology capability vs. buying it',
  'Any strategic technology problem',
]

function TextClarkeButton({ dark = false, large = false }: { dark?: boolean; large?: boolean }) {
  const tone = dark
    ? 'bg-gray-900 text-white hover:bg-gray-700'
    : 'bg-white text-gray-900 hover:bg-gray-100'
  const size = large ? 'px-12 py-5 text-xl' : 'px-8 py-4 text-lg'
  return (
    <a
      href={SMS_HREF}
      className={`inline-block rounded font-bold transition-colors ${tone} ${size}`}
    >
      Text Clarke Moyer
    </a>
  )
}

function SmsNotice({ dark = false }: { dark?: boolean }) {
  const text = dark ? 'text-gray-400' : 'text-gray-500'
  const link = dark ? 'text-gray-300' : 'text-gray-700'
  return (
    <p className={`text-xs mt-3 ${text}`}>
      Message and data rates may apply. Reply STOP to opt out, HELP for help.{' '}
      <Link href="/sms-terms/" className={`underline ${link}`}>
        SMS terms
      </Link>
    </p>
  )
}

export default function WalkAndTalkPage() {
  return (
    <>
      <SchemaScript schema={walkAndTalkServiceSchema()} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Walk and Talk', url: '/walk-and-talk/' },
        ])}
      />

      {/* ── Hero ── */}
      <section className="relative min-h-[52vh] bg-gray-900 flex items-center justify-center pt-36 pb-16 px-4">
        <div className="text-center text-white max-w-4xl">
          <div className="text-sm mb-4 text-gray-400">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>
            {' / '}Walk and Talk
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Walk and Talk Consulting</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Walk through your hardest technology problem with Clarke Moyer. No laptops, no slides. A
            phone call on a walk.
          </p>
          <TextClarkeButton />
          <p className="text-gray-300 mt-4 text-lg">
            or text{' '}
            <a href={SMS_HREF} className="underline font-semibold text-white">
              {TEXT_NUMBER_DISPLAY}
            </a>
          </p>
          <SmsNotice dark />
        </div>
      </section>

      {/* ── The Pitch ── */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-lg">
          <h2>The Pitch</h2>
          <p>Most technology consultants will sell you a PowerPoint and a Zoom call.</p>
          <p>
            Clarke Moyer offers something different: a real conversation, on a walk, with no screens
            between you.
          </p>
          <p>
            Walk and Talk is a consulting format built for senior leaders and business owners who
            want honest, expert perspective on their hardest technology problems without the theater
            of a formal engagement.
          </p>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How It Works</h2>
          <div className="space-y-4">
            {STEPS.map((step) => (
              <div
                key={step.n}
                className="relative bg-white border border-gray-100 rounded-xl p-5 pl-20 shadow-sm"
              >
                <span className="absolute left-4 top-4 text-6xl font-black text-gray-100 leading-none select-none">
                  {step.n}
                </span>
                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What Clarke Advises On ── */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What Clarke Advises On</h2>
          <p className="text-gray-700 text-lg mb-8">
            Clarke specializes in <strong>strategic technology adoption</strong>, specifically the
            barriers that prevent organizations from successfully adopting new technology.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-10">
            <p className="text-blue-900 leading-relaxed">
              Clarke runs the{' '}
              <Link href="/tabs/" className="underline hover:text-blue-700 font-semibold">
                TABS (Technology Adoption Barriers Survey)
              </Link>{' '}
              research platform and earned his <strong>Doctor of Business Administration</strong> at
              Penn State&rsquo;s Smeal College of Business in 2026. Walk and Talk is time with
              someone actively researching the problems you&rsquo;re trying to solve.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {TOPICS.map((topic) => (
              <div
                key={topic}
                className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-3 text-blue-900 text-sm font-medium leading-snug"
              >
                {topic}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing</h2>
          <p className="mb-8 text-gray-700">
            Walk and Talk is my only paid product.{' '}
            <Link href="/pricing/" className="font-medium underline">
              See pricing and what’s included
            </Link>
            .
          </p>

          <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 shadow-sm text-white mb-6">
            <h3 className="text-2xl font-bold mb-2">Four hours of Walk and Talk</h3>
            <p className="text-5xl font-black mb-1">$3,000</p>
            <p className="text-gray-400 text-sm mb-6">four one-hour sessions, $750 an hour</p>
            <ul className="space-y-3 text-gray-200 mb-8">
              <li className="flex gap-3">
                <span className="text-amber-300 font-bold">1</span>
                <span>Book the first hour for $750. It starts your block.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-300 font-bold">2</span>
                <span>The $2,250 balance is due before your second session.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-300 font-bold">3</span>
                <span>At least one session a month, so the block runs about three months.</span>
              </li>
            </ul>
            <TextClarkeButton />
            <SmsNotice dark />
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Sessions run Mon–Fri, at 1:30 PM ET (lunch) or 5:30 PM ET (after hours), one of each a
            day.
          </p>
          <p id="online-booking" className="scroll-mt-32 text-gray-600 text-sm leading-relaxed">
            Would rather pick a time online?{' '}
            <a
              href={BOOK_FIRST_HOUR}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-900 underline font-medium"
            >
              Book the first hour in Microsoft Bookings
            </a>
            .
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mt-3">
            Sessions are recorded and transcribed in Microsoft Teams. Booking a session means you
            agree to the recording.
          </p>
        </div>
      </section>

      {/* ── Nonprofit Callout ── */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-green-50 border border-green-200 rounded-xl p-8">
            <p className="text-2xl font-bold text-green-900 mb-4">
              Registered 501(c)(3)? Walk and Talk is free.
            </p>
            <p className="text-green-800 mb-6 leading-relaxed">
              Registered nonprofits get Walk and Talk at no cost through{' '}
              <strong>Free For Charity</strong>, Clarke&rsquo;s initiative providing free IT and
              business help to charitable organizations. Text Clarke and mention your nonprofit, or
              start at freeforcharity.org.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={SMS_HREF}
                className="inline-block text-center bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-3 rounded transition-colors"
              >
                Text Clarke Moyer
              </a>
              <a
                href="https://freeforcharity.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center border border-green-700 text-green-800 hover:bg-green-100 font-semibold px-6 py-3 rounded transition-colors"
              >
                freeforcharity.org →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Speaking Engagements ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Speaking Engagements</h2>
          <p className="text-gray-700 text-lg mb-6">
            Clarke is available for keynote presentations and sessions at industry events and
            executive retreats.
          </p>
          <p className="text-gray-700 font-semibold mb-3">Preferred formats:</p>
          <ul className="space-y-2 mb-6 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">•</span>Industry conference keynotes and breakout
              sessions
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">•</span>Company and executive offsite retreats
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-400 mt-1">•</span>Leadership team workshops
            </li>
          </ul>
          <p className="text-gray-600 mb-8 leading-relaxed">
            <strong>A note on retreats:</strong> Clarke&rsquo;s preference is to work with
            leadership teams he has an existing relationship with. If your team has done a Walk and
            Talk session, a retreat engagement is a natural next step.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block bg-gray-900 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded transition-colors"
          >
            Inquire About Speaking →
          </a>
          <p className="text-gray-500 text-sm mt-4">
            Have questions first?{' '}
            <Link href="/contact/" className="text-gray-700 underline hover:text-gray-900">
              Contact Clarke →
            </Link>
          </p>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-gray-900 py-24 px-4 text-center text-white">
        <div className="max-w-2xl mx-auto">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Technology Consulting
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Ready to Talk?</h2>
          <p className="text-gray-300 text-xl mb-10 leading-relaxed">
            Text Clarke what you are working on. Expert perspective on your hardest technology
            problem, on a walk, with no screens required.
          </p>
          <TextClarkeButton large />
          <p className="text-gray-300 mt-4">
            <a href={SMS_HREF} className="underline">
              {TEXT_NUMBER_DISPLAY}
            </a>
          </p>
          <SmsNotice dark />
        </div>
      </section>
    </>
  )
}
