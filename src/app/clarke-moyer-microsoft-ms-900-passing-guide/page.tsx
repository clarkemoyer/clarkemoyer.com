import type { Metadata } from 'next';
import Link from 'next/link';
import GuideConsultCta from '@/components/GuideConsultCta';
import RelatedGuides, { GuideArticleSchema } from '@/components/RelatedGuides';
import { guideMetadata } from '@/lib/guides';
import { breadcrumbSchema, SchemaScript } from '@/lib/schema';

export const metadata: Metadata = guideMetadata('clarke-moyer-microsoft-ms-900-passing-guide');

const AMZN_TAG = 'clarkemoyer-20';
function amznSearch(query: string, label: string) {
  const url = `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMZN_TAG}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer sponsored" className="text-blue-600 hover:underline font-medium">
      {label} ↗
    </a>
  );
}

export default function MS900GuidePage() {
  return (
    <>
      <GuideArticleSchema slug="clarke-moyer-microsoft-ms-900-passing-guide" />
      <SchemaScript schema={breadcrumbSchema([
        { name: 'Home', url: '/' },
        { name: 'Certification Guides', url: '/certification/' },
        { name: 'MS-900 Guide', url: '/clarke-moyer-microsoft-ms-900-passing-guide/' },
      ])} />
      <section className="relative min-h-[40vh] bg-gray-900 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="text-center text-white max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm mb-2">
            <Link href="/" className="hover:underline text-gray-300">Home</Link>{' '}
            /{' '}
            <Link href="/certification" className="hover:underline text-gray-300">Certification Guides</Link>{' '}
            / MS-900 Guide
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold">Clarke Moyer Microsoft MS-900 Microsoft 365 Fundamentals Passing Guide</h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 prose prose-lg">

          <div className="not-prose bg-gray-100 border-l-4 border-gray-500 p-5 mb-6">
            <p className="font-bold text-gray-900">🗂 Retired by Microsoft on March 31, 2026</p>
            <p className="text-gray-700 text-sm mt-1">
              Microsoft retired the MS-900 exam and the Microsoft 365 Certified: Fundamentals certification.
              Clarke still holds it, since fundamentals certifications don&rsquo;t expire, but new candidates
              can no longer earn it. This guide stays up for historical context.
            </p>
          </div>

          <div className="not-prose bg-green-50 border-l-4 border-green-600 p-5 mb-8">
            <p className="font-bold text-green-900">✅ Take AB-900 instead</p>
            <p className="text-green-800 text-sm mt-1">
              Microsoft hasn&rsquo;t named an official replacement, but the closest current exam is{' '}
              <a href="https://learn.microsoft.com/en-us/credentials/certifications/copilot-and-agent-administration-fundamentals/" target="_blank" rel="noopener noreferrer" className="underline">
                AB-900: Microsoft 365 Certified: Copilot and Agent Administration Fundamentals
              </a>
              . It covers the same Microsoft 365 core services, security, identity and governance as MS-900,
              plus administering Microsoft 365 Copilot and agents. The study approach below still applies.
            </p>
            <p className="text-sm mt-3">
              {amznSearch('AB-900 Microsoft 365 Copilot and Agent Administration Fundamentals exam guide', 'AB-900 Study Guides on Amazon')}
            </p>
          </div>

          <div className="not-prose bg-blue-50 border-l-4 border-blue-600 p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-3">BLUF: To pass the MS-900, do 4 things</h2>
            <ol className="list-decimal ml-6 space-y-2 text-blue-800">
              <li>Create a public contest with another person to complete the MS-900 before they complete a similar educational objective. Accountability accelerates everything.</li>
              <li>Microsoft Learn&rsquo;s free MS-900 learning path is excellent — do it entirely on your phone. It&rsquo;s short enough to complete in a weekend of commute and downtime.</li>
              <li>Buy a practice test resource primarily for the digital test bank. Run all questions once, rerun only wrong answers until zero remain, then restart with real exam-length mixed sets until 90%+.</li>
              <li>Don&rsquo;t over-study. This is a fundamentals exam. Test when you&rsquo;re consistently over 80% on practice. The re-take is your safety net.</li>
            </ol>
          </div>

          <h2>What Is the MS-900?</h2>
          <p>
            The Microsoft MS-900 (Microsoft 365 Fundamentals) certification validates foundational knowledge
            of Microsoft 365 cloud services, including:
          </p>
          <ul>
            <li>Cloud concepts and Microsoft 365 productivity solutions</li>
            <li>Microsoft 365 security, compliance, privacy, and trust</li>
            <li>Microsoft 365 pricing, licensing, and support</li>
          </ul>
          <p>
            It&rsquo;s the entry point for the Microsoft 365 certification track, equivalent to AZ-900 for the
            Azure track. Both are worth having if you work in a Microsoft-heavy enterprise or DoD environment.
          </p>

          <div className="not-prose bg-yellow-50 border-l-4 border-yellow-500 p-5 mb-8">
            <h3 className="font-bold text-yellow-900 mb-1">📋 Recommended Path</h3>
            <p className="text-yellow-800 text-sm">
              Consider pairing AB-900 with{' '}
              <Link href="/clarke-moyer-microsoft-az-900-passing-guide" className="underline">AZ-900</Link> and{' '}
              <Link href="/clarke-moyer-microsoft-ai-900-passing-guide" className="underline">AI-901 (formerly AI-900)</Link> —
              together they cover the full Microsoft cloud landscape: productivity, infrastructure, and AI.
              All three are approachable fundamentals-level exams.
            </p>
          </div>

          <h2>Free Resource: Microsoft Learn</h2>
          <p>
            The MS-900 learning path retired with the exam. For AB-900, Microsoft&rsquo;s free study guide
            and training map directly to the exam objectives and are the best starting point.{' '}
            <a href="https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-900" target="_blank" rel="noopener noreferrer">
              AB-900 Study Guide on Microsoft Learn ↗
            </a>
          </p>
          <p>
            Microsoft also offers a free official AB-900 practice assessment on AI Skills Navigator. Use it as a
            final readiness check.{' '}
            <a href="https://aka.ms/AB900-PA" target="_blank" rel="noopener noreferrer">
              AB-900 Practice Assessment ↗
            </a>
          </p>

          <h2>Books / Study Materials</h2>

          <h3 className="not-prose mt-6 text-xl font-bold text-gray-900">
            MS-900 Study Guide <span className="text-green-700 text-base font-semibold ml-2">← Get for the Practice Tests</span>
          </h3>
          <p className="not-prose text-gray-700 mt-2 mb-3">
            Clarke used the Packt <em>Microsoft 365 Certified Fundamentals MS-900 Exam Guide (3rd Edition)</em> by
            Aaron Guilmette, Yura Lee and Marcos Zanre. Buy a guide like it primarily to access the digital practice
            test bank. The online test portal is the real value.
          </p>
          <p className="not-prose">
            {amznSearch('Microsoft 365 Certified Fundamentals MS-900 Exam Guide Guilmette Lee Zanre', 'Microsoft 365 Certified Fundamentals MS-900 Exam Guide (3rd Edition)')}
          </p>

          <h3 className="not-prose mt-8 text-xl font-bold text-gray-900">Audio Study Content</h3>
          <p className="not-prose text-gray-700 mt-2 mb-3">
            Reinforce concepts while commuting, walking, or at the gym.
          </p>
          <p className="not-prose">
            {amznSearch('Microsoft 365 Fundamentals MS-900 audiobook exam prep', 'MS-900 Audio Study Content')}
          </p>

          <h2>Test Methodology</h2>
          <p>Clarke&rsquo;s practice test approach for all Microsoft fundamentals exams:</p>
          <ol>
            <li><strong>Microsoft Learn first</strong> — complete the entire free path. It&rsquo;s short and directly exam-mapped.</li>
            <li><strong>All questions once</strong> — work through every practice question in your test bank.</li>
            <li><strong>Wrong answers only</strong> — loop through only missed questions until zero wrong answers remain.</li>
            <li><strong>Mock exam sets</strong> — run full-length, timed, mixed-domain practice exams until consistently over 90%.</li>
            <li><strong>Test on schedule</strong> — don&rsquo;t delay once you hit 80%+ consistently. Re-takes are cheap; over-studying is time you won&rsquo;t get back.</li>
          </ol>

          <p className="not-prose text-xs text-gray-400 mt-12">
            This page contains affiliate links. As an Amazon Associate I earn from qualifying purchases. Product links help support this site at no extra cost to you.{' '}
            <Link href="/affiliate-disclosure" className="underline hover:text-gray-600">Affiliate Disclosure</Link>.
          </p>

          <div className="mt-8 text-center not-prose">
            <RelatedGuides slug="clarke-moyer-microsoft-ms-900-passing-guide" />
            <GuideConsultCta />
            <Link href="/certification" className="text-blue-600 hover:underline font-medium">← Back to Certification Guides</Link>
          </div>
        </div>
      </section>
    </>
  );
}
