'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { groupChildren, navLinks } from '@/lib/navigation'

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [openMobileSection, setOpenMobileSection] = useState<string | null>(null)

  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-[999]">
      {/* Top Header Bar */}
      <div className="bg-black/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left - Search Icon */}
            <div className="flex items-center">
              <a
                href="https://duckduckgo.com/?q=site%3Aclarkemoyer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-300 transition-colors flex items-center"
                aria-label="Search this site (opens in new tab)"
              >
                <svg
                  className="w-5 h-5 inline"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <span className="ml-2 hidden text-sm font-medium tracking-wider sm:inline">
                  SEARCH
                </span>
              </a>
            </div>

            {/* Center - Brand */}
            <div className="text-center">
              <Link href="/" className="text-white hover:text-gray-200 transition-colors">
                <span className="text-lg font-bold tracking-wider leading-tight sm:text-xl sm:tracking-widest">
                  CLARKE MOYER
                </span>
              </Link>
            </div>

            {/* Right - Menu Button */}
            <div className="flex items-center">
              <button
                className="text-white hover:text-gray-300 transition-colors flex items-center"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
                <span className="ml-2 hidden text-sm font-medium tracking-wider sm:inline">
                  MENU
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu: featured Walk and Talk button, then one collapsible section per branch */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto bg-black/90 backdrop-blur-sm border-t border-white/20"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col">
            {navLinks.map((link) => {
              if (link.featured && link.href) {
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className="mb-3 rounded bg-amber-300 px-4 py-3 text-center text-sm font-bold tracking-wider text-gray-900 hover:bg-amber-200 transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    BOOK {link.label}
                  </Link>
                )
              }
              if (link.children) {
                const expanded = openMobileSection === link.id
                const panelId = `mobile-section-${link.id}`
                return (
                  <div key={link.id} className="border-b border-white/10">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-3 text-left text-sm font-semibold tracking-wider text-white bg-transparent border-0 cursor-pointer"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpenMobileSection(expanded ? null : link.id)}
                    >
                      {link.label}
                      <span aria-hidden="true" className="text-lg leading-none text-gray-400">
                        {expanded ? '\u2212' : '+'}
                      </span>
                    </button>
                    <div id={panelId} hidden={!expanded} className="pb-2">
                      {groupChildren(link.children).map(({ group, items }) => (
                        <div key={group ?? 'all'}>
                          {group && (
                            <p className="pt-2 pb-1 pl-4 text-[11px] font-bold tracking-widest text-amber-300">
                              {group}
                            </p>
                          )}
                          {items.map((child) => (
                            <Link
                              key={child.id}
                              href={child.href}
                              className="block py-2 pl-4 text-xs font-medium tracking-wider text-gray-300 hover:text-white transition-colors"
                              onClick={() => setMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              }
              return (
                <Link
                  key={link.id}
                  href={link.href ?? '/'}
                  className="py-3 border-b border-white/10 text-sm font-semibold tracking-wider text-white hover:text-gray-300 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Main Navigation Menu (desktop) */}
      <div className="hidden lg:block relative z-40 overflow-visible bg-black/40 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-auto min-h-12 flex-wrap items-center justify-center gap-x-4 gap-y-1 py-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocusCapture={() => setOpenDropdown(link.id)}
                  onBlurCapture={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null))
                      setOpenDropdown(null)
                  }}
                  onKeyDownCapture={(e) => {
                    if (e.key === 'Escape') {
                      setOpenDropdown(null)
                      if (document.activeElement instanceof HTMLElement) {
                        document.activeElement.blur()
                      }
                    }
                  }}
                >
                  <button
                    type="button"
                    className="text-white hover:text-gray-300 text-sm font-semibold tracking-wider transition-colors flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0"
                    aria-haspopup="true"
                    aria-expanded={openDropdown === link.id}
                    onClick={() => setOpenDropdown(openDropdown === link.id ? null : link.id)}
                  >
                    {link.label}
                    <svg
                      className="w-3 h-3 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  <div
                    className={`absolute top-full left-0 mt-0 bg-black/95 backdrop-blur-sm border border-white/30 rounded-b min-w-[140px] z-[1000] shadow-2xl transition-opacity ${link.children.some((c) => c.group) ? 'grid w-max grid-cols-[max-content_max-content] gap-x-2 py-2' : ''} ${openDropdown === link.id ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                    style={{ zIndex: 1000 }}
                  >
                    {groupChildren(link.children).map(({ group, items }) => (
                      <div key={group ?? 'all'}>
                        {group && (
                          <p className="px-4 pt-2 pb-1 text-xs font-bold tracking-widest text-amber-300">
                            {group}
                          </p>
                        )}
                        <ul className="list-none m-0 p-0">
                          {items.map((child) => (
                            <li key={child.id}>
                              <Link
                                href={child.href}
                                tabIndex={openDropdown === link.id ? 0 : -1}
                                className="block px-4 py-2 text-white hover:bg-white/10 text-sm font-medium tracking-wider transition-colors whitespace-nowrap"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ) : link.href ? (
                <Link
                  key={link.id}
                  href={link.href}
                  className={
                    link.featured
                      ? 'rounded bg-amber-300 px-3 py-1 text-sm font-bold tracking-wider text-gray-900 hover:bg-amber-200 transition-colors'
                      : 'text-white hover:text-gray-300 text-sm font-semibold tracking-wider transition-colors'
                  }
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.id}
                  className="text-white text-sm font-semibold tracking-wider cursor-default"
                >
                  {link.label}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Subtitle Bar */}
      <div className="hidden lg:block relative z-0 bg-black/40 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-10">
            <Link
              href="/walk-and-talk/"
              className="text-white hover:text-gray-300 text-xs font-medium tracking-widest transition-colors"
            >
              WALK AND TALK CONSULTING: FOUR FOCUSED HOURS WITH CLARKE. SEE HOW IT WORKS &rarr;
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
