import { createHmac, timingSafeEqual } from 'node:crypto'

/** A drafted reply waiting for Clarke. Everything needed to send it travels in the signed token. */
export interface Draft {
  /** Inbound Quo message id this replies to (used to avoid double sends). */
  replyTo: string
  /** Client's number, E.164. */
  to: string
  /** The drafted text. */
  text: string
  /** Short note from the agent for Clarke (context, why this reply). Not sent. */
  note?: string
  /** Unix seconds after which the link no longer works. */
  exp: number
}

const b64url = (buf: Buffer) => buf.toString('base64url')

export function signDraft(draft: Draft, key: string): string {
  const payload = b64url(Buffer.from(JSON.stringify(draft), 'utf8'))
  const sig = b64url(createHmac('sha256', key).update(payload).digest())
  return `${payload}.${sig}`
}

export function verifyDraft(
  token: string,
  key: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): Draft | null {
  const [payload, sig] = token.split('.')
  if (!payload || !sig || !key) return null
  const expected = createHmac('sha256', key).update(payload).digest()
  const given = Buffer.from(sig, 'base64url')
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null
  try {
    const draft = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Draft
    if (typeof draft.exp !== 'number' || draft.exp < nowSeconds) return null
    if (!draft.to || !draft.text || !draft.replyTo) return null
    return draft
  } catch {
    return null
  }
}
