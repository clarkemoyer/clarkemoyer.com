import { setting } from './config'

/**
 * Send a text through the Quo API as Clarke. Field names follow the OpenPhone v1 messages API
 * (content, from, to[], userId); confirm against Quo's current API reference before go-live.
 */
export async function sendText(
  to: string,
  content: string,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: boolean; status: number; body: string }> {
  const base = process.env.QUO_API_BASE || 'https://api.openphone.com/v1'
  const res = await fetchImpl(`${base}/messages`, {
    method: 'POST',
    headers: {
      Authorization: setting('QUO_API_KEY'),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content,
      from: setting('QUO_FROM_NUMBER'),
      to: [to],
      userId: process.env.QUO_USER_ID || undefined,
    }),
  })
  return { ok: res.ok, status: res.status, body: await res.text() }
}
