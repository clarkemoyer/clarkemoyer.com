import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions'
import { setting } from '../lib/config'
import { verifyDraft } from '../lib/approvalToken'
import { sendText } from '../lib/quo'
import { rememberOnce } from '../lib/seen'

const MAX_SMS_CHARS = 1600

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function page(title: string, inner: string): HttpResponseInit {
  return {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'",
    },
    body: `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title>
<style>body{font:16px/1.5 system-ui,sans-serif;max-width:36rem;margin:2rem auto;padding:0 1rem;color:#111}
textarea{width:100%;min-height:10rem;font:inherit;padding:.5rem;box-sizing:border-box}
.in{background:#f3f4f6;padding:.75rem;border-radius:.5rem}.note{color:#555;font-size:.9rem}
button{font:inherit;padding:.6rem 1.2rem;margin:.75rem .5rem 0 0;border-radius:.4rem;border:1px solid #111;cursor:pointer}
.send{background:#111;color:#fff}</style></head><body>${inner}</body></html>`,
  }
}

/**
 * GET /api/review?t=… shows the draft in an editable box. Sending needs the POST from that page,
 * so a link preview or scanner opening the URL can never send a text.
 */
export async function review(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  const form = request.method === 'POST' ? await request.formData() : null
  const token = (form?.get('t') as string | null) ?? request.query.get('t') ?? ''
  const draft = verifyDraft(token, setting('APPROVAL_SIGNING_KEY'))
  if (!draft) return page('Link expired', '<h1>This draft link is invalid or expired.</h1><p>Reply in Quo instead.</p>')

  if (request.method === 'GET') {
    return page(
      'Review draft',
      `<h1>Reply to ${escapeHtml(draft.to)}</h1>
${draft.note ? `<p class="note">${escapeHtml(draft.note)}</p>` : ''}
<form method="post"><input type="hidden" name="t" value="${escapeHtml(token)}">
<label for="text">Message</label><textarea id="text" name="text" maxlength="${MAX_SMS_CHARS}">${escapeHtml(draft.text)}</textarea>
<button class="send" name="action" value="send">Send from Quo</button>
<button name="action" value="skip">Skip</button></form>`
    )
  }

  const action = form?.get('action')
  if (action === 'skip') return page('Skipped', '<h1>Skipped. Nothing was sent.</h1>')

  const text = String(form?.get('text') ?? '').trim()
  if (!text || text.length > MAX_SMS_CHARS) return page('Not sent', '<h1>Message is empty or too long.</h1>')
  if (!rememberOnce(`sent:${draft.replyTo}`))
    return page('Already sent', '<h1>A reply to this text was already sent.</h1>')

  const result = await sendText(draft.to, text)
  if (!result.ok) {
    context.error(`Quo send failed with status ${result.status}`)
    return page('Not sent', `<h1>Quo refused the send (status ${result.status}).</h1><p>Reply in Quo instead.</p>`)
  }
  context.log(`Sent approved reply to inbound ${draft.replyTo}${text === draft.text ? '' : ' (edited)'}`)
  return page('Sent', `<h1>Sent.</h1><p class="in">${escapeHtml(text)}</p>`)
}

app.http('review', { route: 'review', methods: ['GET', 'POST'], authLevel: 'anonymous', handler: review })
