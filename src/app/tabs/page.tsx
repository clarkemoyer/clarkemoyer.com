import type { Metadata } from 'next'
import Link from 'next/link'
import { breadcrumbSchema, SchemaScript } from '@/lib/schema'

const description =
  "TABS, the Technology Adoption Barriers Study, is Clarke Moyer's doctoral research platform at Penn State Smeal on why organizations struggle to adopt new technology."

export const metadata: Metadata = {
  title: 'TABS: Technology Adoption Barriers Study',
  description,
  alternates: { canonical: '/tabs/' },
  openGraph: {
    title: 'TABS: Technology Adoption Barriers Study | Clarke Moyer',
    description,
    type: 'website',
    url: '/tabs/',
  },
}

export default function TabsPage() {
  return (
    <>
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'TABS', url: '/tabs/' },
        ])}
      />

      <section className="relative min-h-[40vh] bg-gray-900 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="text-center text-white">
          <div className="text-sm mb-2">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>{' '}
            / TABS
          </div>
          <h1 className="text-5xl md:text-6xl font-bold">TABS</h1>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            The Technology Adoption Barriers Study
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Why good technology doesn&rsquo;t get adopted
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            TABS is the research platform behind Clarke&rsquo;s doctoral work in the Executive
            Doctor of Business Administration program at Penn State Smeal College of Business. It
            studies the organizational, cultural and technical factors that keep organizations from
            successfully adopting new technology.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            The study and its findings live at technologyadoptionbarriers.org. If your organization
            is facing the problems TABS studies, Walk and Talk consulting is the way to work through
            them with Clarke directly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://technologyadoptionbarriers.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-700 text-white font-semibold px-6 py-3 rounded hover:bg-purple-800 transition-colors text-sm tracking-wider text-center"
            >
              VISIT TECHNOLOGYADOPTIONBARRIERS.ORG &rarr;
            </a>
            <Link
              href="/walk-and-talk/"
              className="inline-block bg-gray-900 text-white font-semibold px-6 py-3 rounded hover:bg-gray-700 transition-colors text-sm tracking-wider text-center"
            >
              WALK AND TALK CONSULTING &rarr;
            </Link>
            <Link
              href="/education/smeal-dba/"
              className="inline-block bg-white border border-gray-900 text-gray-900 font-semibold px-6 py-3 rounded hover:bg-gray-100 transition-colors text-sm tracking-wider text-center"
            >
              ABOUT THE eDBA &rarr;
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
