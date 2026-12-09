import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import { verifyQuoSignature } from '../src/lib/quoSignature'
import { parseInboundText } from '../src/lib/quoEvent'
import { classifyKeyword } from '../src/lib/optOut'
import { signDraft, verifyDraft } from '../src/lib/approvalToken'
import { buildApprovalCard } from '../src/lib/teams'
import { rememberOnce } from '../src/lib/seen'

const SECRET = 'whsec_' + Buffer.from('test-signing-key-32-bytes-long!!').toString('base64')
function sign(id: string, ts: string, body: string) {
  const key = Buffer.from(SECRET.slice(6), 'base64')
  return 'v1,' + createHmac('sha256', key).update(`${id}.${ts}.${body}`).digest('base64')
}

test('accepts a correctly signed Quo webhook', () => {
  const body = '{"type":"message.received"}'
  const now = 1_800_000_000
  const sig = sign('msg_1', String(now), body)
  assert.equal(verifyQuoSignature(body, { id: 'msg_1', timestamp: String(now), signature: `v1,bogus ${sig}` }, SECRET, now), true)
})

test('rejects tampered body, stale timestamp and missing headers', () => {
  const now = 1_800_000_000
  const sig = sign('msg_1', String(now), '{"a":1}')
  assert.equal(verifyQuoSignature('{"a":2}', { id: 'msg_1', timestamp: String(now), signature: sig }, SECRET, now), false)
  assert.equal(verifyQuoSignature('{"a":1}', { id: 'msg_1', timestamp: String(now), signature: sig }, SECRET, now + 600), false)
  assert.equal(verifyQuoSignature('{"a":1}', { id: null, timestamp: String(now), signature: sig }, SECRET, now), false)
})

test('parses the current Quo message.received shape', () => {
  const parsed = parseInboundText({
    id: 'EV1',
    type: 'message.received',
    data: {
      resource: { id: 'AC1', direction: 'incoming', text: 'Can we do Tuesday?', createdAt: '2026-12-01T16:00:00Z' },
      context: { conversationId: 'CN1', senderIdentifier: '+15550001111', recipientIdentifiers: ['+15202228104'] },
    },
  })
  assert.deepEqual(parsed, {
    eventId: 'EV1',
    messageId: 'AC1',
    conversationId: 'CN1',
    from: '+15550001111',
    to: ['+15202228104'],
    text: 'Can we do Tuesday?',
    receivedAt: '2026-12-01T16:00:00Z',
  })
})

test('parses the legacy OpenPhone shape and ignores other events', () => {
  const legacy = parseInboundText({
    id: 'EV2',
    type: 'message.received',
    data: { object: { id: 'AC2', from: '+15550002222', to: ['+15202228104'], direction: 'incoming', text: 'hi' } },
  })
  assert.equal(legacy?.from, '+15550002222')
  assert.equal(parseInboundText({ type: 'message.delivered', data: {} }), null)
  assert.equal(parseInboundText({ type: 'message.received', data: { resource: { id: 'x', direction: 'outgoing' } } }), null)
})

test('classifies opt-out and help keywords', () => {
  for (const w of ['STOP', 'stop.', ' Unsubscribe ', 'opt out', 'Revoke']) assert.equal(classifyKeyword(w), 'stop')
  assert.equal(classifyKeyword('HELP'), 'help')
  assert.equal(classifyKeyword('start'), 'start')
  assert.equal(classifyKeyword('please stop by at 5'), null)
  assert.equal(classifyKeyword('yes'), null)
})

test('draft tokens round-trip, expire and reject tampering', () => {
  const key = 'k'.repeat(32)
  const token = signDraft({ replyTo: 'AC1', to: '+15550001111', text: 'Tuesday works.', exp: 2_000 }, key)
  assert.equal(verifyDraft(token, key, 1_000)?.text, 'Tuesday works.')
  assert.equal(verifyDraft(token, key, 3_000), null)
  assert.equal(verifyDraft(token, 'other-key', 1_000), null)
  const [payload, sig] = token.split('.')
  const forged = Buffer.from(JSON.stringify({ replyTo: 'AC1', to: '+15559999999', text: 'x', exp: 2_000 })).toString('base64url')
  assert.equal(verifyDraft(`${forged}.${sig}`, key, 1_000), null)
  assert.ok(payload)
})

test('approval card links to the review page and never sends directly', () => {
  const card = buildApprovalCard({ title: 'Draft', inboundFrom: '+1555', draftText: 'Hi', reviewUrl: 'https://relay/api/review?t=x' })
  const json = JSON.stringify(card)
  assert.match(json, /Action\.OpenUrl/)
  assert.doesNotMatch(json, /Action\.(Submit|Http|Execute)/)
})

test('rememberOnce drops duplicates', () => {
  assert.equal(rememberOnce('dup-test'), true)
  assert.equal(rememberOnce('dup-test'), false)
})
