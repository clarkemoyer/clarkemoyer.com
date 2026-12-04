import type { Metadata } from 'next'
import Link from 'next/link'
import { GUIDES } from '@/lib/guides'
import { breadcrumbSchema, guideListSchema, SchemaScript } from '@/lib/schema'

const DESCRIPTION =
  'Free certification passing guides from Clarke Moyer for CISSP, PMP, SAFe SPC, Security+, ITIL 4, AZ-900 and more, with study methods, books and practice tests.'

export const metadata: Metadata = {
  title: 'Certification Passing Guides',
  description: DESCRIPTION,
  alternates: { canonical: '/certification/' },
  openGraph: {
    title: 'Certification Passing Guides | Clarke Moyer',
    description: DESCRIPTION,
    type: 'website',
    url: '/certification/',
    images: [
      {
        url: '/og/certifications.png',
        width: 1200,
        height: 630,
        alt: 'Clarke Moyer Certification Guides',
      },
    ],
  },
}

export default function CertificationGuidesPage() {
  return (
    <>
      <SchemaScript
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Certification Guides', url: '/certification/' },
        ])}
      />
      <SchemaScript schema={guideListSchema(GUIDES)} />
      <section className="relative min-h-[40vh] bg-gray-900 flex items-center justify-center pt-28 pb-16 px-4">
        <div className="text-center text-white max-w-4xl">
          <div className="text-sm mb-2">
            <Link href="/" className="hover:underline text-gray-300">
              Home
            </Link>{' '}
            / Certification Guides
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">Certification Guides</h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 prose prose-lg">
          <p className="text-xl text-gray-600">
            List of completed Management and Technical certifications, some with guides or methods
            of passing.
          </p>
          <p className="text-gray-500">
            <em>
              Note: For the most up-to-date listing please go to my{' '}
              <a
                href="https://linkedin.com/in/clarkemoyer"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              .
            </em>
          </p>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-5 mb-8">
            <p className="text-blue-900 text-base leading-relaxed">
              Clarke has earned 20 certifications across security, cloud, project management, and
              infrastructure. Each guide below reflects personal experience — not just exam prep.
            </p>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-green-500 pl-4">
            Microsoft Azure Certifications
          </h2>
          <p className="text-gray-600 not-prose">
            Clarke currently recommends these Microsoft Azure certifications — solid entry points
            for cloud, AI, and security in enterprise and DoD environments.
          </p>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-green-900">
                Microsoft AZ-900 Azure Fundamentals Guide
              </h2>
              <span className="text-green-700 text-sm font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                ✅ Recommended
              </span>
            </div>
            <p className="text-green-800 mb-4">
              The entry point for all Azure certifications — establishes the vocabulary and
              framework everything else builds on.
            </p>
            <Link
              href="/clarke-moyer-microsoft-az-900-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the AZ-900 Guide →
            </Link>
          </div>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-green-900">
                Microsoft AI-901 (formerly AI-900) Azure AI Fundamentals Guide
              </h2>
              <span className="text-green-700 text-sm font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                ✅ Recommended
              </span>
            </div>
            <p className="text-green-800 mb-4">
              Entry-level Azure AI certification, now earned through exam AI-901 — essential for
              understanding AI workloads in enterprise and DoD environments before anyone can advise
              on AI policy or procurement.
            </p>
            <Link
              href="/clarke-moyer-microsoft-ai-900-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the AI-900 Guide →
            </Link>
          </div>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-green-900">
                Microsoft SC-900 Security Fundamentals Guide
              </h2>
              <span className="text-green-700 text-sm font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                ✅ Recommended
              </span>
            </div>
            <p className="text-green-800 mb-4">
              Entry point to the Microsoft SC security track — covers security, compliance, and
              identity (SCI) fundamentals. Especially useful for CISSP holders mapping to Azure.
            </p>
            <Link
              href="/clarke-moyer-microsoft-sc-900-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the SC-900 Guide →
            </Link>
          </div>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-green-900">
                SC-500: Cloud &amp; AI Security Engineer
              </h2>
              <span className="text-green-700 text-sm font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                ✅ Recommended
              </span>
            </div>
            <p className="text-green-800 mb-4">
              The closest current exam to the retired AZ-500. Clarke&rsquo;s overview of the full
              Microsoft SC security certification track — SC-900 through SC-100 — and how each cert
              maps to DoD and enterprise security roles.
            </p>
            <Link
              href="/clarke-moyer-microsoft-sc-500-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the SC Series Guide →
            </Link>
          </div>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold text-green-900">
                AZ-500: Azure Security Technologies
              </h2>
              <span className="text-gray-700 text-sm font-semibold bg-gray-200 px-2 py-0.5 rounded-full">
                🗂 Retired 2026
              </span>
            </div>
            <p className="text-green-800 mb-4">
              Microsoft retired the AZ-500 and the Azure Security Engineer Associate certification
              on August 31, 2026. Clarke earned it, and the guide now points new candidates to
              SC-500, Cloud and AI Security Engineer Associate, the closest current exam.
            </p>
            <Link
              href="/clarke-moyer-microsoft-az-500-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the AZ-500 Guide →
            </Link>
          </div>

          <div className="not-prose bg-green-50 border border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-bold text-green-900">
                Microsoft MS-900 Microsoft 365 Fundamentals Guide
              </h2>
              <span className="text-gray-700 text-sm font-semibold bg-gray-200 px-2 py-0.5 rounded-full">
                🗂 Retired 2026
              </span>
            </div>
            <p className="text-green-800 mb-4">
              Microsoft retired the MS-900 on March 31, 2026. Clarke&rsquo;s guide now points new
              candidates to AB-900, Microsoft 365 Copilot and Agent Administration Fundamentals, the
              closest current Microsoft 365 entry exam.
            </p>
            <Link
              href="/clarke-moyer-microsoft-ms-900-passing-guide"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the MS-900 Guide →
            </Link>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-blue-500 pl-4">
            Security &amp; Management Certifications
          </h2>
          <p className="not-prose text-sm text-gray-500 mb-6">
            Former DoD 8570 IAM III qualifiers (DoD 8140 replaced 8570 in 2023) — CISSP, CISSP-ISSEP, PMP, and SAFe SPC.
          </p>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">
              CISSP Certification Passing Guide
            </h2>
            <p className="text-blue-800 mb-4">
              I wrote a detailed guide on how I passed the CISSP on my first attempt.
            </p>
            <Link
              href="/clarke-moyer-cissp-certification-passing-guide"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the CISSP Guide →
            </Link>
          </div>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">
              CISSP-ISSEP Certification Passing Guide
            </h2>
            <p className="text-blue-800 mb-4">
              The ISSEP concentration — Systems Security Engineering Professional. Requires active
              CISSP. Earned November 2019.
            </p>
            <Link
              href="/clarke-moyer-cissp-issep-certification-passing-guide"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the CISSP-ISSEP Guide →
            </Link>
          </div>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">
              PMP Certification Passing Guide
            </h2>
            <p className="text-blue-800 mb-4">
              PMI&rsquo;s flagship project management credential. Study method, Rita Mulcahy
              resources, and test strategy. Earned December 2012.
            </p>
            <Link
              href="/clarke-moyer-pmp-certification-passing-guide"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the PMP Guide →
            </Link>
          </div>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">
              SAFe SPC Certification Passing Guide
            </h2>
            <p className="text-blue-800 mb-4">
              SAFe Practice Consultant (formerly Program Consultant) — the 4-day instructor-led path to leading enterprise
              Lean-Agile transformations. Earned October 2020.
            </p>
            <Link
              href="/clarke-moyer-safe-spc-certification-passing-guide"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the SAFe SPC Guide →
            </Link>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-orange-400 pl-4">
            CompTIA Certifications
          </h2>
          <p className="not-prose text-sm text-gray-500 mb-6">
            Legacy path — see the{' '}
            <Link
              href="/clarke-moyer-cissp-certification-passing-guide"
              className="text-blue-600 hover:underline"
            >
              CISSP guide
            </Link>{' '}
            for the recommended security track and the{' '}
            <Link
              href="/clarke-moyer-safe-spc-certification-passing-guide"
              className="text-blue-600 hover:underline"
            >
              SAFe SPC guide
            </Link>{' '}
            for the recommended project management track.
          </p>
          <p className="not-prose text-sm text-gray-700 mb-6">
            Holding more than one CompTIA cert? Read{' '}
            <Link href="/comptia-ce/" className="text-blue-600 hover:underline font-semibold">
              Project+ CE and managing CompTIA continuing education
            </Link>{' '}
            for CEU counts, fees and which certs renew which.
          </p>

          <div className="not-prose bg-orange-50 border border-orange-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    CompTIA Security+ Passing Guide
                  </h3>
                  <span className="text-xs font-semibold bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">
                    ⚠️ Legacy Path
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  Updated for SY0-801 (V8, Nov 2026) vs SY0-701 (retires June 2027). Approved for many DoD 8140 work
                  roles (formerly the 8570 IAT Level II baseline). Earned November 2008. See CISSP guide for the
                  recommended security track.
                </p>
                <Link
                  href="/clarke-moyer-comptia-security-plus-passing-guide"
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
                >
                  Read the Security+ Guide →
                </Link>
              </div>
            </div>
          </div>

          <div className="not-prose bg-orange-50 border border-orange-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    CompTIA Network+ Passing Guide
                  </h3>
                  <span className="text-xs font-semibold bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">
                    ⚠️ Legacy Path
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  Approved for DoD 8140 work roles such as System Administrator (formerly 8570 IAT
                  Level I). Earned October 2008. Solid networking
                  foundation but superseded by CISSP for career leverage.
                </p>
                <Link
                  href="/clarke-moyer-comptia-network-plus-passing-guide"
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
                >
                  Read the Network+ Guide →
                </Link>
              </div>
            </div>
          </div>

          <div className="not-prose bg-orange-50 border border-orange-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">CompTIA A+ Passing Guide</h3>
                  <span className="text-xs font-semibold bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">
                    ⚠️ Legacy Path
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  Approved for DoD 8140 work roles such as Technical Support Specialist (formerly
                  8570 IAT Level I). Earned August 2008. Hardware and OS
                  fundamentals — a common career starting point. Updated for the current 220-1201
                  and 220-1202 exams.
                </p>
                <Link
                  href="/clarke-moyer-comptia-a-plus-passing-guide"
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
                >
                  Read the A+ Guide →
                </Link>
              </div>
            </div>
          </div>

          <div className="not-prose bg-orange-50 border border-orange-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">
                    CompTIA Project+ Passing Guide
                  </h3>
                  <span className="text-xs font-semibold bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">
                    ⚠️ Legacy Path
                  </span>
                </div>
                <p className="text-gray-700 mb-4">
                  Entry-level project management credential. Earned January 2009. Clarke recommends
                  SAFe SPC instead for enterprise and DoD environments.
                </p>
                <Link
                  href="/clarke-moyer-comptia-project-plus-passing-guide"
                  className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
                >
                  Read the Project+ Guide →
                </Link>
              </div>
            </div>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-gray-400 pl-4">
            VMware Certifications
          </h2>
          <p className="not-prose text-sm text-gray-500 mb-3">
            Former DoD 8570 Computing Environment certifications — VMware data center virtualization and
            cloud management credentials.
          </p>
          <p className="not-prose text-gray-600 mb-6">
            Clarke&rsquo;s VMware track spans over a decade of private cloud and DCGS program work —
            starting before formal VMware certification existed and culminating in cloud management
            and application modernization. This era has given way to cloud-native architecture under
            the CNCF.
          </p>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              VMware VCP-AM Application Modernization Guide
            </h3>
            <p className="mb-2">
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired 2023
              </span>
            </p>
            <p className="text-gray-700 mb-4">
              VCP-AM covers Tanzu, Kubernetes, and container orchestration. VMware retired it in
              July 2023; the guide points to VCAP Administrator VKS 9.0, Broadcom&rsquo;s current
              Kubernetes exam. License: VMW-02637767W.
            </p>
            <Link
              href="/clarke-moyer-vcp-am-passing-guide"
              className="inline-block bg-gray-700 hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the VCP-AM Guide →
            </Link>
          </div>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              VMware VCP6-CMA Cloud Management &amp; Automation Guide
            </h3>
            <p className="mb-2">
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired 2019
              </span>
            </p>
            <p className="text-gray-700 mb-4">
              VCP6-CMA validates skills in vRealize Automation, vRealize Operations, and cloud
              management. Obtained May 2018; retired by VMware in August 2019. The guide points to
              today&rsquo;s VCF Automation exams.
            </p>
            <Link
              href="/clarke-moyer-vcp6-cma-passing-guide"
              className="inline-block bg-gray-700 hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the VCP6-CMA Guide →
            </Link>
          </div>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              VMware VCP5-DCV Data Center Virtualization Guide
            </h3>
            <p className="mb-2">
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired 2017
              </span>
            </p>
            <p className="text-gray-700 mb-4">
              VCP5-DCV covers vSphere 5 — ESXi, vCenter, HA, DRS, and vMotion. Obtained February
              2012; retired by VMware in March 2017.
            </p>
            <Link
              href="/clarke-moyer-vcp5-dcv-passing-guide"
              className="inline-block bg-gray-700 hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the VCP5-DCV Guide →
            </Link>
          </div>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              VMware VCP4-DCV Data Center Virtualization Guide
            </h3>
            <p className="mb-2">
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired 2014
              </span>
            </p>
            <p className="text-gray-700 mb-4">
              VCP4-DCV — the original DCV credential, based on vSphere 4. Obtained November 2010;
              retired by VMware in May 2014.
            </p>
            <Link
              href="/clarke-moyer-vcp4-dcv-passing-guide"
              className="inline-block bg-gray-700 hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the VCP4-DCV Guide →
            </Link>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-gray-300 pl-4">
            Legacy &amp; Retired Certifications
          </h2>
          <p className="not-prose text-sm text-gray-500 mb-6">
            Credentials that are retired or have limited current market value. Included for
            completeness and historical context.
          </p>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-4">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-gray-900">Microsoft MCP Passing Guide</h3>
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired
              </span>
            </div>
            <p className="text-gray-700 mb-4">
              The original Microsoft Certified Professional credential — a Windows XP era cert
              required for SAIC/DCGS hiring in 2009. Retired by Microsoft. Historical context only.
            </p>
            <Link
              href="/clarke-moyer-mcp-passing-guide"
              className="inline-block bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the MCP Guide →
            </Link>
          </div>

          <div className="not-prose bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-gray-900">
                CIW Professional &amp; Database Design Specialist Guide
              </h3>
              <span className="text-xs font-semibold bg-gray-300 text-gray-700 px-2 py-0.5 rounded-full">
                🗂 Retired 2011
              </span>
            </div>
            <p className="text-gray-700 mb-4">
              Foundational web technology credential from 2009. CIW stopped awarding the CIW
              Professional title in June 2011. Clarke recommends Microsoft or CompTIA certs instead
              for market value today.
            </p>
            <Link
              href="/clarke-moyer-ciw-professional-passing-guide"
              className="inline-block bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the CIW Professional Guide →
            </Link>
          </div>

          <h2 className="not-prose text-2xl font-bold text-gray-900 mt-12 mb-4 border-l-4 border-blue-400 pl-4">
            Service Management Certifications
          </h2>

          <div className="not-prose bg-blue-50 border border-blue-200 rounded-lg p-6 hover:shadow-lg transition-shadow mb-8">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-bold text-blue-900">ITIL 4 Foundation Passing Guide</h3>
              <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full">
                🔄 Version 5 out
              </span>
            </div>
            <p className="text-blue-800 mb-4">
              Entry-level IT service management credential — required on certain DoD and enterprise
              contracts. PeopleCert released ITIL Foundation (Version 5) in 2026 and plans to sunset
              ITIL 4 at the end of 2027; the guide covers both.
            </p>
            <Link
              href="/clarke-moyer-itil-4-foundation-passing-guide"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-colors no-underline"
            >
              Read the ITIL 4 Foundation Guide →
            </Link>
          </div>

          <div className="not-prose my-12 border-t-2 border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Full Credentials Record</h2>
            <p className="text-gray-500 text-sm mb-8">
              Complete listing of all certifications, credentials, and degrees held. For detailed
              study guides, see the cards above.
            </p>
          </div>

          <h2>Industry Management Certifications (DFARS)</h2>
          <ul>
            <li>
              <strong>Certified SAFe® 6 Practice Consultant (SPC6), first earned as SPC5</strong>
              <br />
              (Obtained: 2020-Oct-18) (License: 00763322-3362)
              <br />A SAFe implementation professional responsible for training leaders and change
              agents to drive Lean-Agile transformation at enterprise scale.
            </li>
            <li>
              <strong>Project Management Professional (PMP)</strong>
              <br />
              (Obtained: 2012-Dec-22) (License: 1563680)
              <br />
              PMI&rsquo;s most important industry-recognized certification for project managers.
            </li>
            <li>
              <strong>CompTIA Project+ (P+)</strong>
              <br />
              (Obtained: 2009-Jan-14) (License: COMP001007606759)
            </li>
          </ul>

          <h2>
            Industry Certifications (DoD 8570.1M / DoD NICE Framework IAM III, IAT III, &amp; IASAE
            III Qualified)
          </h2>

          <h3>DoD 8570 Baseline Security Certifications</h3>
          <ul>
            <li>
              <strong>CISSP – Information Systems Security Engineering (CISSP-ISSEP)</strong>
              <br />
              (Obtained: 2019-Nov-6) (License: 393607)
            </li>
            <li>
              <strong>Certified Information Systems Security Professional (CISSP)</strong>
              <br />
              (Obtained: 2018-Dec-05) (License: 393607)
            </li>
            <li>
              <strong>CompTIA Secure Infrastructure Specialist (CSIS)</strong> — includes S+ce,
              N+ce, &amp; A+ce
              <br />
              (Obtained: 2013-Aug-27) (License: COMP001007606759)
            </li>
            <li>
              <strong>CompTIA Security+ (S+ce)</strong> (Obtained: 2008-Nov-19)
            </li>
            <li>
              <strong>CompTIA Network+ (N+ce)</strong> (Obtained: 2008-Oct-08)
            </li>
            <li>
              <strong>CompTIA A+ (A+ce)</strong> (Obtained: 2008-Aug-15)
            </li>
          </ul>

          <h3>DoD 8570 Computing Environment Certifications</h3>
          <ul>
            <li>
              <strong>
                VMware Certified Professional – Application Modernization 2021/2022 (VCP-AM)
              </strong>{' '}
              (License: VMW-02637767W)
            </li>
            <li>
              <strong>
                VMware Certified Professional 6 – Cloud Management and Automation (VCP6-CMA)
              </strong>{' '}
              (Obtained: 2018-May-15)
            </li>
            <li>
              <strong>Microsoft Certified Professional (MCP)</strong> (Obtained: 2009-Mar-21)
            </li>
            <li>
              <strong>CIW Professional</strong> (Obtained: 2009-Apr-22) including CIW Database
              Design Specialist
            </li>
          </ul>

          <h3>Microsoft Azure Certifications</h3>
          <ul>
            <li>
              <strong>Microsoft MS-900: Microsoft 365 Fundamentals</strong>
              <br />
              (Obtained: 2023-Jun-19)
            </li>
            <li>
              <strong>Microsoft AZ-900: Azure Fundamentals</strong>
            </li>
            <li>
              <strong>Microsoft AI-900: Azure AI Fundamentals</strong>
            </li>
            <li>
              <strong>Microsoft SC-900: Security, Compliance, and Identity Fundamentals</strong>
            </li>
            <li>
              <strong>Microsoft Certified: Azure Security Engineer Associate (AZ-500)</strong>
              <br />
              (Obtained: 2020-Jun-16; expired 2022; Microsoft retired AZ-500 in 2026)
            </li>
          </ul>

          <h3>Service Management</h3>
          <ul>
            <li>
              <strong>ITIL 4 Foundation</strong>
            </li>
            <li>
              <strong>GitLab Certified Associate</strong>
            </li>
          </ul>

          <h2>Degrees and Graduate Certificates</h2>
          <ul>
            <li>DBA (Focus: IT Management) — Penn State University (Conferred 08/15/2026)</li>
            <li>
              GC-PM (Focus: Project Management) — University of Maryland (Completed 08/30/2012)
            </li>
            <li>
              MBA-ITM (Focus: IT Management) — Western Governors University (Completed 6/18/2010)
            </li>
            <li>
              BS-IT (Focus: Information Technology) — Western Governors University (Completed
              07/16/2009)
            </li>
            <li>A.A.S. (Focus: Electronics Technology) — Cochise College (Awarded 12/2013)</li>
          </ul>
        </div>
      </section>

      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Planning your next certification?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Whether you are mapping out your own path or building a training plan for your team,
            book a Walk and Talk and work through it with Clarke in one focused conversation.
          </p>
          <Link
            href="/walk-and-talk/"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Book a Walk and Talk
          </Link>
        </div>
      </section>
    </>
  )
}
