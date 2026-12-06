'use client'

import { useSyncExternalStore, type ComponentPropsWithoutRef } from 'react'
import { smsDraftHref, type SmsDraft } from '@/lib/contact'

const subscribe = () => () => {}
const serverSnapshot = () => false

function appleMobileSnapshot() {
  const { userAgent, platform, maxTouchPoints } = navigator
  return /iPad|iPhone|iPod/i.test(userAgent) || (platform === 'MacIntel' && maxTouchPoints > 1)
}

type SmsLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { draft?: SmsDraft }

export default function SmsLink({ draft = 'general', ...props }: SmsLinkProps) {
  // Start with the standard SMS URI in static HTML. Apple mobile clients commonly need &body.
  // A draft is best effort: the messaging app decides what to prefill, and only the visitor sends.
  const appleMobile = useSyncExternalStore(subscribe, appleMobileSnapshot, serverSnapshot)
  return <a {...props} href={smsDraftHref(draft, appleMobile)} />
}
