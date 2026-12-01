import type { Metadata } from 'next'
import Link from 'next/link'
import ConsultCta from '@/components/ConsultCta'

export const metadata: Metadata = {
  alternates: { canonical: '/personal-project-manager/' },
  title: 'Personal Project Manager (Legacy Offer)',
  description:
    'Clarke Moyer no longer offers the Personal Project Manager service. Book a Walk and Talk instead, and ask for a referral to a premier project manager if you need full-time support.',
  openGraph: {
    title: 'Personal Project Manager (Legacy Offer) | Clarke Moyer',
    description:
      'The Personal Project Manager offer has been retired. Book a Walk and Talk, or ask Clarke for a referral to a premier full-time project manager.',
    type: 'website',
    url: '/personal-project-manager/',
  },
}

export default function PersonalProjectManagerPage() {
  return (
    <>
      <section className="relative min-h-[40vh] bg-gray-900 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="text-center text-white max-w-4xl">
          <div className="text-sm mb-2">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>{' '}
            / Personal Project Manager
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Personal Project Manager</h1>
          <p className="mt-4 text-lg text-gray-300">This is a legacy offer.</p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div
            data-testid="legacy-notice"
            className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-6 mb-10"
          >
            <p className="font-bold text-amber-900 text-lg">
              The Personal Project Manager offer has been retired.
            </p>
            <p className="text-amber-800 mt-2">
              Clarke no longer takes on new Personal Project Manager engagements. If you are looking
              for project leadership help, start with a Walk and Talk.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">Start with a Walk and Talk</h2>
          <p className="text-gray-700 mb-8">
            A Walk and Talk is a focused working session with Clarke. Bring the project, the problem
            or the decision you are stuck on, and leave with a clear plan for what to do next.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">Need full-time support?</h2>
          <p className="text-gray-700 mb-8">
            If your project needs a dedicated project manager rather than advice, Clarke can refer
            you to premier project managers for direct, full-time (FTE) support. Mention it when you
            book or reach out, and Clarke will make the introduction.
          </p>

          <ConsultCta
            heading="Ready to talk through your project?"
            body="Book a Walk and Talk, or contact Clarke to ask for a referral to a full-time project manager."
            showContact
          />
        </div>
      </section>
    </>
  )
}
