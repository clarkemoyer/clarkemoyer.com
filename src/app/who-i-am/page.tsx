import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  alternates: { canonical: '/who-i-am/' },
  title: 'Who I Am',
  description:
    'Learn about Clarke Moyer — husband, father, DoD contractor, Army veteran, education supporter, and charity founder.',
  openGraph: {
    title: 'Who I Am | Clarke Moyer',
    description:
      'Learn about Clarke Moyer — husband, father, DoD contractor, Army veteran, education supporter, and charity founder.',
    type: 'website',
    url: '/who-i-am/',
  },
}

export default function WhoIAmPage() {
  return (
    <>
      <section className="relative min-h-[40vh] bg-gray-900 flex items-center justify-center py-24 px-4">
        <div className="text-center text-white">
          <div className="text-sm mb-2">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>{' '}
            / Who I Am
          </div>
          <h1 className="text-5xl md:text-6xl font-bold">Who I Am</h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 prose prose-lg">
          <p className="text-xl text-gray-600 mb-8">
            Start your targeting packages here. This is a general introduction to who I am and what
            motivates me.
          </p>

          <div
            className="not-prose mb-12 rounded-2xl bg-blue-50 p-6 text-center shadow-sm ring-1 ring-blue-100"
            data-testid="who-i-am-top-cta"
          >
            <p className="mb-4 text-lg font-semibold text-blue-950">
              Prefer a conversation? Walk and Talk is the best place to start.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/walk-and-talk"
                className="inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white no-underline transition-colors hover:bg-blue-700"
              >
                Book a Walk and Talk
              </Link>
              <a
                href="https://linkedin.com/in/clarkemoyer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-blue-600 px-8 py-3 font-semibold text-blue-700 no-underline transition-colors hover:bg-blue-50"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>

          <h2>Husband and Father</h2>
          <p>
            I am married to April Moyer and we have 2 children Autumn Moyer and Clarke S. Moyer. We
            focus on doing fun things around the house and saving for great vacations. For pictures
            and a better view of my family life, send me a friend request on Facebook.
          </p>

          <h2>Education Supporter</h2>
          <p>
            I started late into education. When getting out of the Army I did not think that I
            &ldquo;needed&rdquo; a college education. Times have changed for me. I have now invested
            in myself through both technical certifications and formal education.
          </p>
          <p>
            I have earned nearly 20 industry certifications along with many trainings. For more information regarding my
            DoD and industry IT certifications please visit my{' '}
            <a href="https://linkedin.com/in/clarkemoyer" target="_blank" rel="noopener noreferrer">
              LinkedIn Page
            </a>
            .
          </p>
          <p>
            For formal education, I hold a BS-IT and an MBA-ITM from WGU as well as a graduate
            certificate of project management from UMUC. In August 2026 I earned a Doctor of Business Administration (DBA) from Penn State&rsquo;s Smeal College of Business.
          </p>
          <p>
            I highly recommend WGU to anyone seeking to further their education. For more
            information please see my <Link href="/wgu-referral">WGU alumni referral page</Link>.
          </p>

          <h2>DoD Contractor</h2>
          <p>
            Since leaving the US Army as a 33W (35T) I have worked for several great companies and
            organizations. My services have focused primarily on Agile information technology
            support. This support has spanned multiple size organizations at different echelons
            across the government sector. For a full listing of my experience and education please
            view my{' '}
            <a href="https://linkedin.com/in/clarkemoyer" target="_blank" rel="noopener noreferrer">
              LinkedIn Page
            </a>
            .
          </p>
          <p>I am currently employed by PSU-ARL.</p>

          <h2>Physical Investor / Charity Supporter</h2>
          <p>
            Taking an active role in investing for the future is to me a critical part of
            anyone&rsquo;s life. Investing to me means more than just stocks and bonds stashed away
            in a 401K. Taking a physical approach to investing I hold many unique assets above and
            beyond stocks and bonds.
          </p>
          <p>
            I have also founded a 501c3 non profit that helps to educate other nonprofits and
            charity staff on IT, business and marketing topics. To learn more visit{' '}
            <a href="https://freeforcharity.org" target="_blank" rel="noopener noreferrer">
              freeforcharity.org
            </a>
            .
          </p>

          <div
            className="mt-12 flex flex-col gap-4 pb-32 text-center sm:flex-row sm:justify-center md:pb-0"
            data-testid="who-i-am-cta"
          >
            <Link
              href="/walk-and-talk"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors no-underline"
            >
              Book a Walk and Talk
            </Link>
            <a
              href="https://linkedin.com/in/clarkemoyer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-blue-600 text-blue-700 hover:bg-blue-50 font-semibold px-8 py-3 rounded-full transition-colors no-underline"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
