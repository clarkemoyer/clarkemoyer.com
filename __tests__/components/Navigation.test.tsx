import React from 'react'
import { render, screen } from '@testing-library/react'
import Navigation from '../../src/components/Navigation'
import { navLinks } from '../../src/lib/navigation'

jest.mock('next/navigation', () => ({ usePathname: () => '/' }))

describe('Navigation', () => {
  it('renders the nav landmark', () => {
    render(<Navigation />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('renders a home link with href="/"', () => {
    render(<Navigation />)
    const homeLinks = screen.getAllByRole('link').filter((el) => el.getAttribute('href') === '/')
    expect(homeLinks.length).toBeGreaterThan(0)
    // At least one must have text matching the brand
    const brandLink = homeLinks.find((el) => el.textContent?.match(/clarke moyer/i))
    expect(brandLink).toBeTruthy()
  })

  it('renders a DuckDuckGo search link or Search button', () => {
    render(<Navigation />)
    const searchLink = screen.queryByRole('link', { name: /search/i })
    const searchBtn = screen.queryByRole('button', { name: /search/i })
    const control = searchLink || searchBtn
    expect(control).toBeTruthy()
    // If it's a link, it should point to DuckDuckGo
    if (searchLink) {
      expect(searchLink.getAttribute('href')).toContain('duckduckgo.com')
    }
  })

  it('renders a menu toggle button', () => {
    render(<Navigation />)
    expect(screen.getByRole('button', { name: /toggle menu/i })).toBeInTheDocument()
  })

  it('features Walk and Talk as a top-level link', () => {
    render(<Navigation />)
    const link = screen.getByRole('link', { name: 'WALK AND TALK' })
    expect(link.getAttribute('href')).toMatch(/^\/walk-and-talk\/?$/)
  })

  it('keeps every menu link on a short internal route with a trailing slash', () => {
    for (const item of navLinks) {
      for (const href of [item.href, ...(item.children ?? []).map((c) => c.href)]) {
        if (href) expect(href).toMatch(/^\/[a-z0-9-/]*\/$/)
      }
    }
  })

  it('no longer lists referral programs or the legacy offer at the top level', () => {
    const top = navLinks.map((l) => l.label)
    expect(top).not.toContain('WGU REFERRAL PROGRAM')
    expect(top).not.toContain('PSU-ARL REFERRAL PROGRAM')
    const all = navLinks.flatMap((l) => [l.href, ...(l.children ?? []).map((c) => c.href)])
    expect(all).not.toContain('/personal-project-manager/')
  })
})
