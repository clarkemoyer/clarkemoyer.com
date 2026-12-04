# Conversion events (GA4 via GTM)

The site pushes conversion events to the GTM `dataLayer` from
`src/components/ConversionTracker.tsx` (logic in `src/lib/analytics.ts`).
A push happens only when analytics consent applies (`src/lib/consent.ts`):

- **EEA, UK, Switzerland** (guessed from the browser time zone; any
  `Europe/*` zone counts, and an unknown zone falls back to opt-in): only after
  the visitor accepts.
- **Everywhere else (mainly the US):** by default, unless the visitor declined
  or the browser sends Global Privacy Control.

Microsoft Clarity runs only after an explicit Accept, in every region.

GTM (`GTM-5JL6TDQW`) forwards them to GA4 (`G-C2Q1HC0GVQ`). That setup went
live on 2026-12-01 as GTM version 5 and is described under "Current setup"
below. The "GTM setup" and "GA4 setup" sections further down are kept as the
from-scratch reference.

## Consent signals

On every page load the cookie banner pushes:

```js
gtag('consent', 'update', {
  analytics_storage,
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
})
dataLayer.push({
  event: 'consent_update',
  analytics_consent: 'granted' | 'denied', // drives the Google Tag (GA4)
  analytics_consent_explicit: 'granted' | 'denied', // granted only after Accept; drives Clarity
  marketing_consent: 'denied',
})
```

`src/app/layout.tsx` sets Consent Mode v2 defaults (everything denied) before
GTM loads. This is Consent Mode "basic": the Google Tag does not fire at all
until `consent_update` grants analytics, so no cookieless pings are sent.

GTM version 6 (staged 2026-12-01, publish before merging the region-consent PR)
moves `Microsoft Clarity - Official` to the trigger
`CE - Analytics consent explicit` (`consent_update` where
`{{DLV - analytics_consent_explicit}}` equals `granted`). Publish it first:
until the site code deploys, the site never sends that field, so Clarity
simply pauses; the reverse order would let Clarity run by default in the US.

## Current setup (live since 2026-12-01)

**GTM version 5, "Conversion events + consent gating"**

| Item                            | Type                                                                | Fires on                         |
| ------------------------------- | ------------------------------------------------------------------- | -------------------------------- |
| `Google Tag` (G-C2Q1HC0GVQ)     | Google Tag, once per page                                           | `CE - Analytics consent granted` |
| `Microsoft Clarity - Official`  | Clarity template                                                    | `CE - Analytics consent granted` |
| `GA4 Event - Conversion events` | GA4 Event, name `{{Event}}`, 10 parameters from `DLV - *` variables | `CE - Conversion events`         |

- `CE - Analytics consent granted`: Custom Event `consent_update` where
  `{{DLV - analytics_consent}}` equals `granted`. The cookie banner pushes
  `consent_update` when a visitor saves a choice, and again on every page load
  for a visitor who already chose (`src/components/cookie-consent/index.tsx`).
- `CE - Conversion events`: Custom Event matching the regex in step 2 below.
- Before version 5, the Google Tag fired on `Initialization - All Pages` and
  Clarity on `All Pages`, so both ran for every visitor before the cookie
  banner was answered. The GTM loader itself still runs on every page, but no
  tag fires and nothing is sent to Google or Microsoft until analytics consent
  is granted. Visitor counts in GA4 and Clarity dropped from this date because
  of that change, not because of a traffic change.
- Rollback: Tag Manager → Versions → version 4 → Publish.

**GA4 property 362129069 (stream `http://www.clarkemoyer.com - GA4`)**

- Custom dimensions (event scope): Booking type, Contact method, Affiliate
  network, ASIN, Referral program, CTA destination.
- Enhanced measurement: page views (with history changes), scrolls and file
  downloads on. **Outbound clicks stay off**: GA4's built-in outbound click
  event sends the full link URL, and the Bookings URL contains a mailbox
  address. `walk_and_talk_booking_click` covers that click without it.
- Search Console: `clarkemoyer.com` (Domain property) linked on 2026-12-01.
  The Search Console reports appear in GA4 under Reports once data flows
  (allow a couple of days).
- Key events: `walk_and_talk_booking_click` was marked as a key event on
  2026-12-02. `contact_click`, `affiliate_click` and `referral_click` had no
  hits yet as of 2026-12-04. GA4 only lists an event for starring after it has
  processed one, so star each under Admin → Data display → Events → Recent
  events once it appears.
- Verified 2026-12-01 (GTM v5, before region-based consent): with no consent
  saved, the page loaded only `gtm.js`. After "Accept All", GA4 and Clarity
  loaded, and a Bookings click showed up in GA4 Realtime.
- Verified 2026-12-01 (GTM v6 + region-based consent): a new visitor in a US
  time zone got GA4 with `analytics_consent` granted and the notice banner,
  and Clarity did not load until "Accept All".
  Those test clicks (2) are in the 2026-12-01 data.

## Events

| Event                         | Fires when someone clicks                                                                                       | Parameters                                                                                                                                        | Mark as key event?                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `walk_and_talk_booking_click` | A Microsoft Bookings link (`outlook.office.com/bookwithme/...`) on any page                                     | `booking_type` (meeting type id, or `booking_page`), `link_url` (always `https://outlook.office.com/bookwithme/`), `link_text`, `page_path`       | **Yes.** Primary conversion.                                                                              |
| `contact_click`               | `mailto:`, `sms:`, `tel:` links, or Clarke's LinkedIn profile                                                   | `contact_method` (`mailto`, `sms`, `tel`, `linkedin`), `link_url` and `link_text` (for mailto/sms/tel both are just the method name), `page_path` | **Yes.** Secondary lead.                                                                                  |
| `affiliate_click`             | Any Amazon link                                                                                                 | `affiliate_network` (`amazon`), `affiliate_tag`, `asin` (when the link has one), `link_url`, `page_path`                                          | **Yes**, if you want affiliate clicks in the key-event report. Revenue itself stays in Amazon Associates. |
| `referral_click`              | Outbound links for the WGU (`wgu.edu`) or Penn State ARL (`psu.wd1.myworkdayjobs.com`, `arl.army.mil`) programs | `referral_program` (`wgu`, `psu_arl`), `link_url`, `page_path`                                                                                    | Optional. Low volume, so a key event makes it easy to see.                                                |
| `walk_and_talk_cta_click`     | An internal link to `/walk-and-talk/` or `/contact/` from another page                                          | `cta_destination`, `link_url`, `link_text`, `page_path`                                                                                           | **No.** This is a funnel step, useful for seeing which pages send people to the booking page.             |

Privacy notes: the Bookings URL contains a mailbox address and `mailto:`/`sms:`
links contain an address or phone number, and the visible text of those links
often repeats it. For mailto/sms/tel clicks the tracker replaces both `link_url`
and `link_text` with the method name, so GA4 never receives contact details.

All events are click intent, not completed bookings. Microsoft Bookings runs
on Microsoft's domain, so a finished booking can't be measured on this site.
Compare `walk_and_talk_booking_click` counts against actual Bookings
confirmations to estimate the completion rate.

## GTM setup (one time)

1. **Variables → New → Data Layer Variable**, one per parameter:
   `booking_type`, `contact_method`, `affiliate_network`, `affiliate_tag`,
   `asin`, `referral_program`, `cta_destination`, `link_text`, `link_url`,
   `page_path`. Name each `DLV - <param>`.
2. **Triggers → New → Custom Event**
   - Name: `CE - Conversion events`
   - Event name: `^(walk_and_talk_booking_click|contact_click|affiliate_click|referral_click|walk_and_talk_cta_click)$`
   - Check **Use regex matching**. Fires on all custom events.
3. **Tags → New → Google Analytics: GA4 Event**
   - Measurement ID: `G-C2Q1HC0GVQ` (or the existing Google tag)
   - Event name: `{{Event}}`
   - Event parameters: add each parameter above mapped to its `DLV - ...` variable.
   - Trigger: `CE - Conversion events`.
   - If the existing GA4 configuration tag uses a consent condition, add the
     same condition here. The site already withholds these pushes without
     consent, so this is a second safeguard.
4. **Preview** in Tag Assistant: accept analytics on the cookie banner, click
   a Bookings link on `/walk-and-talk/`, and confirm the tag fires. Decline
   analytics and confirm nothing fires.
5. **Submit / Publish** the container.

## GA4 setup (one time)

1. **Admin → Data display → Custom definitions → Create custom dimension**
   (event scope) for `booking_type`, `contact_method`, `affiliate_network`,
   `asin`, `referral_program` and `cta_destination`. Without this, the
   parameters are collected but can't be used in reports.
2. **Admin → Data display → Events**: after the first events arrive (up to 24
   hours), turn on **Mark as key event** for `walk_and_talk_booking_click` and
   `contact_click`, plus `affiliate_click` and `referral_click` if wanted.
   The current GA4 UI has no way to create a key event by name before the
   event has been seen.
3. Optional: in **Admin → Key events**, give `walk_and_talk_booking_click` a
   default value (for example an expected value per booking click) so GA4
   reports estimated revenue for it.

## Reading the results

- **Reports → Engagement → Events**, filtered to the names above, shows volume.
- **Explore → Free form** with `page_path` (or Landing page) as rows and key
  events as values shows which pages produce bookings and affiliate clicks.
- **Explore → Funnel**: `page_view` of `/walk-and-talk/` →
  `walk_and_talk_booking_click` shows booking-page conversion.
