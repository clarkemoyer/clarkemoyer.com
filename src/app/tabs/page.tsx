import type { Metadata } from 'next'
import Link from 'next/link'
import { breadcrumbSchema, SchemaScript } from '@/lib/schema'

const TABS_URL = 'https://technologyadoptionbarriers.org'

const description =
  "TABS, the Technology Adoption Barriers Survey, is Clarke Moyer's open-science doctoral research at Penn State Smeal on what stops organizations from getting value from new technology."

export const metadata: Metadata = {
  title: 'TABS: Technology Adoption Barriers Survey',
  description,
  alternates: { canonical: '/tabs/' },
  openGraph: {
    title: 'TABS: Technology Adoption Barriers Survey | Clarke Moyer',
    description,
    type: 'website',
    url: '/tabs/',
  },
}

// Frozen CRP 2026 dataset (N=200): share of leaders who put each barrier in
// their forced-choice top three. Source: technologyadoptionbarriers.org
// src/data/crp-sensitivity-analysis.json (top3_pick_counts).
const topBarriers = [
  { label: 'High cost of acquiring or implementing new technology', pct: 37.5 },
  { label: 'Difficulty integrating with existing legacy systems', pct: 36.5 },
  { label: 'Resistance to change among employees or middle management', pct: 28.0 },
]

const instrument = [
  { count: '18', label: 'organizational barriers to technology adoption' },
  { count: '17', label: 'readiness and capability indicators' },
  { count: '8', label: 'maturity dimensions' },
]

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
            The Technology Adoption Barriers Survey. Know the barriers, break the barriers.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            What stops organizations from getting value from new technology?
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            TABS is an open-science research project that measures the obstacles keeping
            organizations from realizing the value of new technology. Clarke designed it as his
            Culminating Research Project in the Doctor of Business Administration program at the
            Penn State Smeal College of Business.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            The survey asks senior leaders 43 questions across three areas, then asks them to pick
            the three barriers they consider most pressing.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {instrument.map((item) => (
              <div key={item.label} className="bg-gray-50 rounded-lg p-5">
                <div className="text-4xl font-bold text-purple-700">{item.count}</div>
                <div className="text-gray-700 mt-1">{item.label}</div>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            The three barriers leaders pick first
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Share of leaders who ranked each barrier in their top three. Frozen 2026 research
            dataset, 200 respondents.
          </p>
          <ol className="space-y-4 mb-6 list-none p-0">
            {topBarriers.map((b, i) => (
              <li key={b.label}>
                <div className="flex items-baseline justify-between gap-4 mb-1">
                  <span className="text-gray-900 font-medium">
                    {i + 1}. {b.label}
                  </span>
                  <span className="text-gray-900 font-bold whitespace-nowrap">
                    {b.pct.toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded">
                  <div className="h-2 bg-purple-700 rounded" style={{ width: `${b.pct * 2}%` }} />
                </div>
              </li>
            ))}
          </ol>
          <p className="text-gray-700 leading-relaxed mb-12">
            A live sample keeps growing beyond the 2026 dataset, and every result, the public
            dataset and the analysis code are published openly. The full findings, from reliability
            to factor analysis, are on the TABS site.
          </p>

          <div className="bg-purple-50 border-l-4 border-purple-600 rounded-lg p-6 mb-10">
            <h3 className="text-lg font-bold text-purple-900 mb-2">
              Facing these barriers in your organization?
            </h3>
            <p className="text-purple-800 leading-relaxed">
              Walk and Talk consulting is where Clarke works through them with you directly: a
              focused conversation about your adoption problem, grounded in what the research shows.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-4">
            <Link
              href="/walk-and-talk/"
              className="inline-block bg-gray-900 text-white font-semibold px-6 py-3 rounded hover:bg-gray-700 transition-colors text-sm tracking-wider text-center"
            >
              WALK AND TALK CONSULTING &rarr;
            </Link>
            <a
              href={`${TABS_URL}/results`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-700 text-white font-semibold px-6 py-3 rounded hover:bg-purple-800 transition-colors text-sm tracking-wider text-center"
            >
              SEE THE FULL RESULTS &rarr;
            </a>
            <a
              href={`${TABS_URL}/start`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white border border-gray-900 text-gray-900 font-semibold px-6 py-3 rounded hover:bg-gray-100 transition-colors text-sm tracking-wider text-center"
            >
              TAKE THE SURVEY &rarr;
            </a>
          </div>
          <p className="text-gray-500 text-sm mt-6">
            More about the doctoral program on the{' '}
            <Link href="/education/smeal-dba/" className="underline hover:text-gray-700">
              Penn State Smeal eDBA page
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
