import { setting } from './config'

export interface CardInput {
  title: string
  inboundFrom: string
  inboundText?: string
  draftText?: string
  note?: string
  reviewUrl?: string
}

/**
 * Adaptive card for Clarke's Teams chat. Buttons are links (Action.OpenUrl) to the relay's review
 * page, where sending takes a deliberate POST, so link previews and scanners can never send a text.
 */
export function buildApprovalCard(input: CardInput): Record<string, unknown> {
  const body: Record<string, unknown>[] = [
    { type: 'TextBlock', text: input.title, weight: 'Bolder', size: 'Medium', wrap: true },
    { type: 'TextBlock', text: `From ${input.inboundFrom}`, isSubtle: true, spacing: 'None' },
  ]
  if (input.inboundText)
    body.push({ type: 'TextBlock', text: `“${input.inboundText}”`, wrap: true, style: 'default' })
  if (input.draftText)
    body.push(
      { type: 'TextBlock', text: 'Draft reply', weight: 'Bolder', spacing: 'Medium' },
      { type: 'TextBlock', text: input.draftText, wrap: true }
    )
  if (input.note)
    body.push({ type: 'TextBlock', text: input.note, wrap: true, isSubtle: true, size: 'Small' })

  const actions = input.reviewUrl
    ? [{ type: 'Action.OpenUrl', title: 'Review, edit and send', url: input.reviewUrl }]
    : []

  return {
    type: 'message',
    attachments: [
      {
        contentType: 'application/vnd.microsoft.card.adaptive',
        content: {
          $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
          type: 'AdaptiveCard',
          version: '1.4',
          body,
          actions,
        },
      },
    ],
  }
}

/** Post a card to the Teams Workflows "post to a chat when a webhook request is received" flow. */
export async function postToTeams(
  card: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch
): Promise<boolean> {
  const res = await fetchImpl(setting('TEAMS_WORKFLOW_URL'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(card),
  })
  return res.ok
}
