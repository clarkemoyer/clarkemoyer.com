import type { Metadata } from 'next'
import CTAButtons from '@/components/CTAButtons'
import { getContentFile } from '@/lib/content'
import Link from 'next/link'
import ConsultCta from '@/components/ConsultCta'

export const metadata: Metadata = {
  alternates: { canonical: '/wgu-referral/' },
  title: 'WGU Referral Program',
  description:
    'Absolutely free, alumni referral program for Western Governors University. Start your degree today.',
  openGraph: {
    title: 'WGU Referral Program | Clarke Moyer',
    description:
      'Absolutely free, alumni referral program for Western Governors University. Start your degree today.',
    type: 'website',
    url: '/wgu-referral/',
  },
}

export default async function WGUReferralPage() {
  const content = await getContentFile('wgu-referral')

  return (
    <>
      <main className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-brand hover:text-brand-hover font-medium mb-8 inline-block"
          >
            ← Back to Home
          </Link>

          <h1 className="text-4xl font-bold text-gray-900 mb-8">WGU Referral Program</h1>

          {content ? (
            <div
              className="prose prose-lg max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: content.content }}
            />
          ) : (
            <p className="text-gray-600">Content coming soon...</p>
          )}

          <ConsultCta
            className="mt-12"
            heading="Want help planning your WGU path?"
            body="Book a Walk and Talk with Clarke to map out which WGU degree and certifications fit your career goals."
            showContact
          />

          <div className="mt-12 pt-8 border-t">
            <h3 className="text-xl font-semibold mb-4">Connect with me</h3>
            <CTAButtons />
          </div>
        </div>
      </main>
    </>
  )
}
