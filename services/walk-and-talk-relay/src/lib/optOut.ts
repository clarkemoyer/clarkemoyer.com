/**
 * Opt-out and help keywords. The FCC rule effective 2026 lists these words; any other clear
 * request to stop also counts, so the agent is told to treat those as opt-outs too.
 */
const STOP_WORDS = new Set([
  'stop',
  'quit',
  'end',
  'revoke',
  'opt out',
  'optout',
  'cancel',
  'unsubscribe',
  'stopall',
])
const START_WORDS = new Set(['start', 'unstop'])
const HELP_WORDS = new Set(['help', 'info'])

export type Keyword = 'stop' | 'start' | 'help' | null

export function classifyKeyword(text: string | undefined | null): Keyword {
  const t = (text ?? '')
    .trim()
    .toLowerCase()
    .replace(/[.!\s]+$/g, '')
    .replace(/\s+/g, ' ')
  if (STOP_WORDS.has(t)) return 'stop'
  if (START_WORDS.has(t)) return 'start'
  if (HELP_WORDS.has(t)) return 'help'
  return null
}
