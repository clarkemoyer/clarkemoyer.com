import { createHmac, timingSafeEqual } from 'node:crypto'

/** Reject deliveries signed more than five minutes from now (Quo's example uses the same window). */
export const MAX_AGE_SECONDS = 5 * 60

export interface SignatureHeaders {
  id: string | null
  timestamp: string | null
  signature: string | null
}

/**
 * Verify a Quo webhook (Standard Webhooks / svix format).
 * Signed content is `${webhook-id}.${webhook-timestamp}.${rawBody}`, HMAC-SHA256 with the
 * base64-decoded part of the `whsec_` secret; `webhook-signature` holds space-separated
 * `v1,<base64>` entries and any one may match.
 */
export function verifyQuoSignature(
  rawBody: string,
  headers: SignatureHeaders,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): boolean {
  const { id, timestamp, signature } = headers
  if (!id || !timestamp || !signature || !secret) return false

  const ts = Number(timestamp)
  if (!Number.isFinite(ts) || Math.abs(nowSeconds - ts) > MAX_AGE_SECONDS) return false

  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64')
  const expected = createHmac('sha256', key).update(`${id}.${timestamp}.${rawBody}`).digest()

  return signature
    .split(' ')
    .map((entry) => entry.split(','))
    .filter(([version, value]) => version === 'v1' && value)
    .some(([, value]) => {
      const given = Buffer.from(value, 'base64')
      return given.length === expected.length && timingSafeEqual(given, expected)
    })
}
