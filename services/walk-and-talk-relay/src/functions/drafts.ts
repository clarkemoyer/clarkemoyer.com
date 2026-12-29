import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions'
import { timingSafeEqual } from 'node:crypto'
import { setting } from '../lib/config'
import { signDraft } from '../lib/approvalToken'
import { buildApprovalCard, postToTeams } from '../lib/teams'

const DRAFT_TTL_SECONDS = 72 * 60 * 60

function keyMatches(given: string | null, expected: string): boolean {
  if (!given) return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

interface DraftRequest {
  replyTo: string
  to: string
  inboundText?: string
  draft: string
  note?: string
  /** true = tell Clarke something (for example an opt-out in plain words); nothing to send. */
  notice?: boolean
}

/**
 * POST /api/drafts — called by the Claude routine with its drafted reply.
 * Header `x-relay-key` must match RELAY_DRAFT_KEY. Posts an approval card to Clarke in Teams.
 * Nothing is sent to the client from here.
 */
export async function drafts(
  request: HttpRequest,
  context: InvocationContext
): Promise<HttpResponseInit> {
  if (!keyMatches(request.headers.get('x-relay-key'), setting('RELAY_DRAFT_KEY')))
    return { status: 401 }

  let input: DraftRequest
  try {
    input = (await request.json()) as DraftRequest
  } catch {
    return { status: 400 }
  }
  if (input?.notice && input.note?.trim() && input.to) {
    const posted = await postToTeams(
      buildApprovalCard({ title: input.note.trim(), inboundFrom: input.to, inboundText: input.inboundText })
    ).catch(() => false)
    return { status: posted ? 201 : 502, jsonBody: { posted } }
  }
  if (!input?.replyTo || !/^\+\d{10,15}$/.test(input.to ?? '') || !input.draft?.trim())
    return { status: 400, jsonBody: { error: 'replyTo, to (E.164) and draft are required' } }

  const token = signDraft(
    {
      replyTo: input.replyTo,
      to: input.to,
      text: input.draft.trim(),
      note: input.note,
      exp: Math.floor(Date.now() / 1000) + DRAFT_TTL_SECONDS,
    },
    setting('APPROVAL_SIGNING_KEY')
  )
  const reviewUrl = `${setting('PUBLIC_BASE_URL')}/api/review?t=${encodeURIComponent(token)}`

  const posted = await postToTeams(
    buildApprovalCard({
      title: 'Draft reply ready',
      inboundFrom: input.to,
      inboundText: input.inboundText,
      draftText: input.draft.trim(),
      note: input.note,
      reviewUrl,
    })
  ).catch((e) => {
    context.error('Teams post failed', e)
    return false
  })

  return { status: posted ? 201 : 502, jsonBody: { posted, reviewUrl } }
}

app.http('drafts', { route: 'drafts', methods: ['POST'], authLevel: 'anonymous', handler: drafts })
