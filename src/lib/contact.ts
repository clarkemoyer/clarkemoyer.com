/**
 * Clarke's public texting number. Every "Text Clarke" button reads from here,
 * so moving to the permanent business number is a one-line change.
 */
export const TEXT_NUMBER_E164 = '+15202228104'
export const TEXT_NUMBER_DISPLAY = '(520) 222-8104'
export const SMS_HREF = `sms:${TEXT_NUMBER_E164}`
function smsDraft(body: string): string {
  return `${SMS_HREF}?body=${encodeURIComponent(body)}`
}

export const WALK_AND_TALK_SMS_HREF = smsDraft(
  'Hi Clarke, can we talk about Walk and Talk? The rollout or decision I am working on is: '
)
export const NONPROFIT_WALK_AND_TALK_SMS_HREF = smsDraft(
  'Hi Clarke, I have a question about Walk and Talk for a registered 501(c)(3). My organization is: '
)
export const SPEAKING_SMS_HREF = smsDraft(
  'Hi Clarke, can we talk about a speaking engagement? The event, date, and audience are: '
)

export const CONTACT_EMAIL = 'clarke@moyermanagement.com'
