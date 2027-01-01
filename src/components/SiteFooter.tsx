import SmsLink from '@/components/SmsLink'
import Link from 'next/link'
import CookiePreferencesButton from '@/components/cookie-preferences-button'
import { groupChildren, navLinks, type NavChild } from '@/lib/navigation'
import { TEXT_NUMBER_DISPLAY as PHONE_DISPLAY } from '@/lib/contact'

const LINKEDIN_URL = 'https://www.linkedin.com/in/clarkemoyer'

type FooterColumn = { id: string; heading: string; items: NavChild[] }

// Columns come from the header menu (src/lib/navigation.ts) so the footer
// mirrors the same branches. Top-level links without a dropdown (Walk and
// Talk, TABS, Contact) share one "Work with Clarke" column; dropdowns with
// groups (Education) become one column per group.
function buildColumns(): FooterColumn[] {
  const standalone: NavChild[] = navLinks
    .filter((l) => !l.children && l.href)
    .map((l) => ({ id: l.id, href: l.href!, label: l.label }))

  const branches = navLinks.flatMap((l) =>
    groupChildren(l.children ?? []).map((g) => ({
      id: `${l.id}-${g.group ?? 'all'}`,
      heading: g.group ?? l.label,
      items: g.items,
    }))
  )

  return [{ id: 'work', heading: 'WORK WITH CLARKE', items: standalone }, ...branches]
}

const legalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/affiliate-disclosure', label: 'Affiliate Disclosure' },
  { href: '/sms-terms', label: 'SMS Terms' },
]

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 10h8M8 14h5m-9 6 2.2-3.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8H4Z"
      />
    </svg>
  )
}

/**
 * Site-wide footer, rendered once in the root layout so every page gets it.
 * Order: Walk and Talk call to action, the site map (mirrors the header
 * menu), then contact, legal links and the affiliate notice.
 */
export default function SiteFooter() {
  const columns = buildColumns()

  return (
    <footer id="menu-footer" className="bg-gray-950 text-gray-300">
      {/* Call to action: Walk and Talk is the site's paid offer */}
      <div className="border-b border-white/10 bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Working through a technology decision?
            </h2>
            <p className="mt-2 text-base leading-relaxed text-gray-300">
              Talk it through with Clarke on a Walk and Talk: a focused one-on-one conversation
              about your technology, security, or program challenge.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/walk-and-talk/"
              className="rounded-full bg-amber-300 px-6 py-3 text-center font-bold text-gray-900 transition-colors hover:bg-amber-200"
            >
              Book a Walk and Talk
            </Link>
            <Link
              href="/contact/"
              className="rounded-full border border-white/40 px-6 py-3 text-center font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Contact Clarke
            </Link>
          </div>
        </div>
      </div>

      {/* Site map and contact details */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="mb-10 lg:col-span-3 lg:mb-0">
          <Link href="/" className="text-xl font-bold text-white hover:text-amber-200">
            Clarke Moyer
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-gray-400">
            Technology consultant and researcher. Walk and Talk consulting, the Technology Adoption
            Barriers Survey, certification passing guides, and Free For Charity.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <SmsLink className="inline-flex items-center gap-2 text-gray-200 hover:text-white hover:underline">
                <ChatIcon />
                Text {PHONE_DISPLAY}
              </SmsLink>
              <p className="mt-1 text-xs text-gray-400">
                If your messaging app opens a blank message, type a short note about what you need.
              </p>
            </li>
            <li>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gray-200 hover:text-white hover:underline"
              >
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-9">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
            {columns.map((col) => (
              <div key={col.id}>
                <h2 className="mb-3 text-xs font-bold tracking-widest text-amber-300">
                  {col.heading}
                </h2>
                <ul className="space-y-2">
                  {col.items.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="text-xs font-medium tracking-wide text-gray-300 hover:text-white hover:underline"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* Legal */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
          <div className="space-y-2 lg:max-w-xl">
            <p className="text-gray-300">
              Copyright © 2010–{new Date().getFullYear()} Clarke Moyer. Hosted on Free For Charity Hosting.
            </p>
            <p className="text-xs leading-relaxed text-gray-400">
              This site contains affiliate links. As an Amazon Associate I earn from qualifying
              purchases at no extra cost to you.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-gray-300 underline hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookiePreferencesButton className="text-gray-300 underline hover:text-white" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
