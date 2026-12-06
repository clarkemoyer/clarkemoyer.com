/**
 * Clarke's public texting number. Every "Text Clarke" button reads from here,
 * so moving to the permanent business number is a one-line change.
 */
export const TEXT_NUMBER_E164 = '+15202228104'
export const TEXT_NUMBER_DISPLAY = '(520) 222-8104'
export const SMS_DRAFTS = {
  general: 'Hi Clarke, I’m reaching out about: ',
  walkAndTalk:
    'Hi Clarke, can we talk about Walk and Talk? The rollout or decision I am working on is: ',
  nonprofit:
    'Hi Clarke, I have a question about Walk and Talk for a registered 501(c)(3). My organization is: ',
  privacy: 'Hi Clarke, I have a question about your site’s privacy policy: ',
  smsSupport: 'Hi Clarke, I have a question about texting you: ',
  speaking:
    'Hi Clarke, can we talk about a speaking engagement? The event, date, and audience are: ',
} as const

export type SmsDraft = keyof typeof SMS_DRAFTS

export function smsDraftHref(draft: SmsDraft, appleMobile = false): string {
  const separator = appleMobile ? '&' : '?'
  return `sms:${TEXT_NUMBER_E164}${separator}body=${encodeURIComponent(SMS_DRAFTS[draft])}`
}

export const CONTACT_EMAIL = 'clarke@moyermanagement.com'
