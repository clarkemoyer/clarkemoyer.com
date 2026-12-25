/**
 * Per-instance memory of ids already handled, so a redelivered webhook or a double-tapped Send
 * does nothing. Flex Consumption can run more than one instance; move this to Table storage if
 * duplicates show up in practice.
 */
const seen = new Map<string, number>()
const TTL_MS = 48 * 60 * 60 * 1000

export function rememberOnce(id: string, now = Date.now()): boolean {
  for (const [key, at] of seen) if (now - at > TTL_MS) seen.delete(key)
  if (seen.has(id)) return false
  seen.set(id, now)
  return true
}
