import { setting } from './config'
import type { InboundText } from './quoEvent'

/** Max characters the routine fire endpoint accepts in `text`. */
export const MAX_FIRE_TEXT = 65_536

/**
 * Wake the Claude Code routine (runs on Clarke's Max plan) with one inbound text.
 * The routine sees this as a <routine-fire-payload> block. There is no idempotency key, so the
 * caller must not retry a fire that may have succeeded.
 */
export async function fireRoutine(
  inbound: InboundText,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: boolean; status: number; sessionUrl?: string }> {
  const payload = JSON.stringify({ kind: 'walk_and_talk_inbound_text', ...inbound }).slice(
    0,
    MAX_FIRE_TEXT
  )
  const res = await fetchImpl(setting('ROUTINE_FIRE_URL'), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${setting('ROUTINE_TOKEN')}`,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'experimental-cc-routine-2026-04-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: payload }),
  })
  let sessionUrl: string | undefined
  try {
    sessionUrl = ((await res.json()) as { claude_code_session_url?: string }).claude_code_session_url
  } catch {
    // error bodies are logged by the caller from the status alone
  }
  return { ok: res.ok, status: res.status, sessionUrl }
}
