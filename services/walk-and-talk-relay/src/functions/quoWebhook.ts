import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions'
import { setting } from '../lib/config'
import { verifyQuoSignature } from '../lib/quoSignature'
import { parseInboundText } from '../lib/quoEvent'
import { classifyKeyword } from '../lib/optOut'
import { fireRoutine } from '../lib/routine'
import { buildApprovalCard, postToTeams } from '../lib/teams'
import { rememberOnce } from '../lib/seen'

/**
 * POST /api/quo — Quo `message.received` webhook.
 * Verifies the signature, drops duplicates, handles opt-out words without waking the agent,
 * and otherwise fires the Claude routine, which drafts a reply and posts it back to /api/drafts.
 */
export async function quoWebhook(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  const rawBody = await request.text()
  const valid = verifyQuoSignature(
    rawBody,
    {
      id: request.headers.get('webhook-id'),
      timestamp: request.headers.get('webhook-timestamp'),
      signature: request.headers.get('webhook-signature'),
    },
    setting('QUO_WEBHOOK_SECRET')
  )
  if (!valid) return { status: 401 }

  let body: unknown
  try {
    body = JSON.parse(rawBody)
  } catch {
    return { status: 400 }
  }

  const inbound = parseInboundText(body)
  if (!inbound) return { status: 204 }
  if (!rememberOnce(`in:${inbound.messageId}`)) return { status: 200, body: 'duplicate' }

  const keyword = classifyKeyword(inbound.text)
  if (keyword === 'stop' || keyword === 'start' || keyword === 'help') {
    // Quo/carrier handle the confirmation text. Tell Clarke and do not draft a reply.
    context.log(`Keyword ${keyword} from a contact; agent not fired`)
    await postToTeams(
      buildApprovalCard({
        title:
          keyword === 'stop'
            ? 'Opt-out received: do not text this number again'
            : keyword === 'start'
              ? 'Opt-in received'
              : 'HELP request received',
        inboundFrom: inbound.from,
        inboundText: inbound.text,
      })
    ).catch((e) => context.error('Teams post failed', e))
    return { status: 200 }
  }

  // Never retry a fire: the endpoint has no idempotency key and a retry starts a second session.
  const fired = await fireRoutine(inbound).catch((e) => {
    context.error('Routine fire threw', e)
    return { ok: false, status: 0 }
  })
  if (!fired.ok) {
    context.error(`Routine fire failed with status ${fired.status}`)
    await postToTeams(
      buildApprovalCard({
        title: `New text, but the drafting agent could not start (status ${fired.status}). Reply in Quo.`,
        inboundFrom: inbound.from,
        inboundText: inbound.text,
      })
    ).catch((e) => context.error('Teams post failed', e))
  }
  // Always 200 so Quo does not redeliver and fire the agent twice.
  return { status: 200 }
}

app.http('quoWebhook', {
  route: 'quo',
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: quoWebhook,
})
