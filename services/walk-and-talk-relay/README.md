# Walk and Talk texting relay

A small Azure Functions app (Flex Consumption, Node 20) that connects Quo texting to a Claude
Code routine on Clarke's Max plan, with Clarke approving every reply in Teams.

It is not part of the static site build. The site's `tsconfig.json` excludes `services/`.

## How a text flows

1. A client texts the Quo business number. Quo posts `message.received` to `POST /api/quo`.
2. The relay checks the Quo signature (`webhook-id`, `webhook-timestamp`, `webhook-signature`,
   HMAC-SHA256 over `id.timestamp.body`), drops duplicates and catches STOP/HELP/START.
3. Otherwise it fires the routine (`POST .../routines/{trig_id}/fire`, routine token, `text`
   holds the event as JSON). It never retries a fire, because a retry starts a second session.
4. The routine (instructions in [`agent/routine-prompt.md`](agent/routine-prompt.md)) reads
   HubSpot and Outlook, drafts a reply and posts it to `POST /api/drafts` with `x-relay-key`.
5. The relay posts an adaptive card to Clarke's Teams chat. Its button opens
   `GET /api/review?t=…`, a page with the draft in an editable box.
6. Clarke taps **Send from Quo** (a POST, so link previews can't send) or **Skip**. The relay
   sends through the Quo API as Clarke.

Nothing reaches a client without Clarke pressing Send. The review link is signed, carries the
recipient, and expires after 72 hours.

## Endpoints

| Route | Caller | Auth |
| --- | --- | --- |
| `POST /api/quo` | Quo webhook | Quo signature |
| `POST /api/drafts` | Claude routine | `x-relay-key` header |
| `GET/POST /api/review` | Clarke, from the Teams card | Signed, expiring token |

## Settings

Secrets go in Key Vault and are referenced from app settings as
`@Microsoft.KeyVault(SecretUri=…)`. The function app reads them with its managed identity.

| Setting | What it is |
| --- | --- |
| `QUO_WEBHOOK_SECRET` | The webhook's `whsec_…` signing secret from Quo |
| `QUO_API_KEY` | Quo API key (send only) |
| `QUO_API_BASE` | Quo API base URL. Default `https://api.openphone.com/v1` |
| `QUO_FROM_NUMBER` | The Quo business number, E.164 |
| `QUO_USER_ID` | Clarke's Quo user id, so sends show as him |
| `ROUTINE_FIRE_URL` | The routine's Fire URL from claude.ai/code/routines |
| `ROUTINE_TOKEN` | The routine's API token (`sk-ant-oat01-…`). Scoped to firing that one routine |
| `RELAY_DRAFT_KEY` | Random string shared with the routine |
| `APPROVAL_SIGNING_KEY` | Random string, relay only, signs review links |
| `TEAMS_WORKFLOW_URL` | URL of a Teams Workflows "post to a chat when a webhook request is received" flow |
| `PUBLIC_BASE_URL` | The function app's https URL |

`local.settings.example.json` lists them for local runs.

## Deploy (Azure CLI)

```bash
RG=rg-walk-and-talk; LOC=eastus2; APP=wnt-relay-$RANDOM; ST=wntrelay$RANDOM; KV=kv-wnt-$RANDOM
az functionapp list-flexconsumption-locations -o table   # confirm $LOC offers Flex
az group create -n $RG -l $LOC
az storage account create -n $ST -g $RG -l $LOC --sku Standard_LRS
az functionapp create -n $APP -g $RG -s $ST --flexconsumption-location $LOC \
  --runtime node --runtime-version 20 --instance-memory 512
az functionapp identity assign -n $APP -g $RG
az keyvault create -n $KV -g $RG -l $LOC --enable-rbac-authorization true
# grant the app's identity "Key Vault Secrets User" on $KV, add the secrets, then set
# app settings to Key Vault references.
npm ci && npm run build && func azure functionapp publish $APP
```

Cost at about 500 texts a month is inside Flex Consumption's free grant, plus a few cents of
storage and Key Vault reads.

## Setup only Clarke can do

1. **Quo:** get the business number, register it for business texting (EIN), create an API key,
   and add a webhook for `message.received` pointing at `https://<app>/api/quo`. Copy the signing
   secret.
2. **Routine:** at claude.ai/code/routines, create a routine with the prompt in
   `agent/routine-prompt.md`, add an API trigger, and generate its token (shown once).
3. **Teams:** in Teams, Workflows, create "Post to a chat when a webhook request is received",
   pick the chat with yourself, and copy the URL.
4. Put those values in Key Vault.

## Before go-live, verify

- The Quo send-message endpoint and field names (`content`, `from`, `to`, `userId`) against
  Quo's current API reference. Webhook signing follows Quo's "Validate webhook signatures" page.
- Whether texts Clarke sends from the Quo app also arrive as webhooks. Outgoing messages are
  ignored here either way.
- Duplicate protection is per instance (`src/lib/seen.ts`). Move it to Table storage if a
  duplicate ever shows up.

## Test

```bash
npm ci && npm test
```
