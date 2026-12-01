/** The parts of a Quo `message.received` event the relay uses. */
export interface InboundText {
  eventId: string
  messageId: string
  conversationId: string | null
  from: string
  to: string[]
  text: string
  receivedAt: string
}

type Json = Record<string, unknown>
const obj = (v: unknown): Json => (v && typeof v === 'object' ? (v as Json) : {})
const str = (v: unknown): string | null => (typeof v === 'string' ? v : null)

/**
 * Parse a Quo webhook body. Handles the current shape (data.resource + data.context) and the
 * legacy OpenPhone v4 shape (data.object with from/to). Returns null for anything that is not an
 * incoming text.
 */
export function parseInboundText(body: unknown): InboundText | null {
  const event = obj(body)
  if (event.type !== 'message.received') return null
  const data = obj(event.data)
  const resource = obj(data.resource ?? data.object)
  const context = obj(data.context)

  if (resource.direction && resource.direction !== 'incoming') return null

  const from = str(context.senderIdentifier) ?? str(resource.from)
  const toRaw = context.recipientIdentifiers ?? resource.to
  const to = Array.isArray(toRaw) ? toRaw.filter((x): x is string => typeof x === 'string') : []
  const messageId = str(resource.id)
  if (!from || !messageId) return null

  return {
    eventId: str(event.id) ?? messageId,
    messageId,
    conversationId: str(context.conversationId) ?? str(resource.conversationId),
    from,
    to,
    text: str(resource.text) ?? '',
    receivedAt: str(resource.createdAt) ?? str(event.createdAt) ?? new Date().toISOString(),
  }
}
