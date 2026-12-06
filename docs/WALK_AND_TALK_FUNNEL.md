# Walk and Talk landing page measurement

Destination: `/walk-and-talk/readiness/`. The landing page is text-first. A click opens an SMS composer; it does not prove the visitor sent a message or paid.

## Day-one measurement

| Stage             | Source           | Definition                                                                                                                                                                                                          |
| ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Landing visit     | GA4              | Landing-page sessions for the readiness route, split by source, medium, and campaign. Analytics consent applies.                                                                                                    |
| SMS intent        | GA4 via GTM      | Existing `contact_click` event with `contact_method=sms` and `cta_destination=walk_and_talk_readiness_hero` or `walk_and_talk_readiness_offer`. Use session-level data for rates; repeat clicks are not new people. |
| Inquiry           | Messaging inbox  | A unique prospect actually sends an inbound text about Walk and Talk. Follow-ups in the same thread do not count again.                                                                                             |
| Qualified inquiry | Private lead log | The person has a specific organizational rollout decision and is a plausible buyer for the paid engagement.                                                                                                         |
| Paid first hour   | Payment record   | The initial $750 payment is confirmed. A calendar reservation is not payment.                                                                                                                                       |
| Booked first hour | Calendar         | A first session is scheduled. Keep this distinct from payment.                                                                                                                                                      |

The site uses the existing GA4 event and mapped `cta_destination` field. It does not add a new GTM event, advertising tags, identifiers, or cookies. The destination values are fixed allowlisted labels. Analytics gets neither the phone number nor the message. Footer SMS links remain generic; they do not enter the campaign CTA tally. A separate Ads Manager source is not configured by this change.

Example campaign destination: `/walk-and-talk/readiness/?utm_source=chatgpt&utm_medium=paid&utm_campaign=walk_and_talk_readiness`. Use a different tag for organic LinkedIn, and never put names, email addresses or phone numbers in campaign URLs. Use the platform-provided ad click reference only under the applicable consent and measurement rules; do not invent one or copy it into a text.

For the initial pilot, keep the lead log private, not in this repository. One row per inquiry: internal lead ID, first contact date, confirmed or self-reported source (unknown is valid), variant if known, qualification, confirmed amount and date, and booking date. Ask how the prospect found you if attribution is otherwise missing. No attribution by timestamp guesses. Compare mature cohorts weekly: spend, qualified leads, confirmed first payments, cost per qualified lead, cost per paid first session, and unattributed counts. Keep warm LinkedIn and referrals separate from paid traffic.

## Validate after deployment, before ads

1. Load a tagged URL on mobile with analytics permission and confirm pageview/campaign in GA4 DebugView or Realtime. Tap each text button and verify one consent-gated `contact_click` with the right placement and no contact details. Repeat with analytics declined and confirm no events. Check iOS, Android, and a desktop without an SMS handler.
2. Send one internal test inquiry, verify it reaches the inbox, record a test qualification, then use the payment provider's test mode to verify the confirmation and its handoff to the calendar. Exclude test records from results.
3. If using ChatGPT Ads conversion optimization later, configure a data source in Ads Manager and verify one test event end to end. Use `lead_created` only for a real lead, not a click. Use `order_created` only for a confirmed first-hour payment (750 USD, not the full engagement value). Keep provider credentials server-side, use a stable event ID for deduplication, preserve eligible attribution signals, and honor privacy choices. A static landing-page click cannot supply a downstream payment event by itself. Reuse the initial aggregate reconciliation until this path is proven.

## First A/B test, once there is a baseline

- Test one change: the current “Find what could hold up your rollout before you commit” headline versus “Is your infrastructure ready for the technology you want to adopt?” Keep offer, price, CTA, ad, audience, schedule and follow-up the same.
- Randomly assign eligible visitors 50/50 on arrival and keep a visitor on the same version. Measure exposure explicitly, along with a stable A/B variant and known downstream source. Do not use separate ads or warm versus cold traffic as a substitute for randomizing the page. Report unmatched or unconsented traffic separately; do not try to recover it through fingerprinting.
- Pick a primary metric and sample target before starting. Use qualified inquiries per measured visitor if paid volume is too low, with cost per paid first session as the business outcome to watch. Track SMS clicks as diagnostic only; watch lead quality and reply time as guardrails.
- Run through enough full weekly cycles and give cohorts time to qualify and pay. Check the assignment ratio and instrumentation first. Don’t stop on an early lead or declare a winner from a handful of inquiries. If volume is too low, run one page and improve it using buyer conversations rather than splitting the spend.

No experiment or advertising budget is activated by this change.
