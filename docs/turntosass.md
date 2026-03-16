# DACE SaaS Strategy

Last updated: March 16, 2026

This document turns the current DACE weekend project into a realistic SaaS strategy without changing the app code yet. It describes what exists in this repo today, what a Cloudflare Workers based SaaS version should look like, where the security gaps are, and how to think about cost, trade-offs, and launch sequencing.

## Current State of the App

### Runtime and deployment shape

- The app is a Nuxt SSR app deployed as a Cloudflare Worker.
- `nuxt build` outputs the Worker entry at `.output/server/index.mjs`.
- Static assets are served from `.output/public`.
- `wrangler.jsonc` is the deployment source of truth today:
  - `main` points to `.output/server/index.mjs`
  - `assets.directory` points to `.output/public`
  - `workers_dev` is enabled
  - the custom domain route is `dace.lol`
  - observability is enabled
- `nuxt.config.ts` uses Nitro's Cloudflare mode with `nodejs_compat`.

### App and frontend flow

- `app.vue` now resolves request context first:
  - `dace.lol` renders the control plane
  - active tenant hosts mount the chat app
  - pending, failed, or unknown tenant hosts render guard screens
- For active tenant hosts, `app.vue` mounts `SpacetimeDBProvider`.
- The SpacetimeDB host comes from `runtimeConfig.public.spacetimeHost`, and the database name comes from the resolved tenant record with a runtime fallback.
- `app.vue` stores the SpacetimeDB auth token in `localStorage` under a key derived from host and database name.
- `components/AppContentLegacy.vue` is the current top-level app shell in use. It drives:
  - first-run bootstrap
  - PIN login
  - chat room entry
  - pre-login and post-login transitions
- The active user-facing screens live in:
  - `components/screens/ChatBootstrapScreen.vue`
  - `views/Login.vue`
  - `views/Chat.vue`
  - `views/PostLoginCarousel.vue`
  - `views/PreLoginPreloader.vue`

### SpacetimeDB backend model

The SpacetimeDB module lives in `spacetimedb/src/index.ts`.

Current tables:

- `chatAccount`
- `chatCredential`
- `chatSession`
- `presence`
- `message`
- `messageReaction`
- `typingState`
- `callHistory`
- `sharedWallpaper`

Current reducers:

- `bootstrap_chat`
- `login_with_pin`
- `logout`
- `send_message`
- `set_message_reaction`
- `set_typing`
- `clear_typing`
- `log_call_started`
- `log_call_ended`
- `log_call_canceled`
- `log_missed_call`
- `update_shared_wallpaper`

Important product constraints in the current schema and reducers:

- The app is hardcoded for exactly two account slots.
- Bootstrap is first-write-wins: once accounts exist, `bootstrap_chat` refuses to run again.
- Authentication is based on a 4-digit PIN stored in `chatCredential`.
- Presence, typing, messages, reactions, call history, and wallpaper state are all driven through SpacetimeDB tables and subscriptions.

### Stream Video token route

- `server/api/stream-video-token.get.ts` signs Stream Video JWTs server-side using `STREAM_API_SECRET`.
- The route validates `slot` and resolves a Stream user identity before signing.
- The returned payload includes:
  - `apiKey`
  - `callType`
  - `expiresAt`
  - `token`
  - `user`

This is already a correct pattern for keeping Stream signing secrets off the client.

### Cloudflare Access middleware

- `server/middleware/cloudflare-access.ts` does two things today:
  - canonicalizes requests to the first allowed host
  - optionally enforces Cloudflare Access JWT verification for configured protected hosts
- Verification uses the `Cf-Access-Jwt-Assertion` header or `CF_Authorization` cookie.
- The middleware is driven by runtime config:
  - `allowedHosts`
  - `cloudflareAccessProtectedHosts`
  - `cloudflareAccessEnforce`
  - `cloudflareAccessAud`
  - `cloudflareAccessJwksUrl`

This is a solid base, but it currently protects only the hosts explicitly listed in config.

## Cloudflare Workers Deployment Model

### How deployment works today

The current deployment flow is already Worker-native:

1. Run `nuxt build` or `bun run build`
2. Deploy with `wrangler deploy`

Cloudflare serves:

- SSR and server routes from the Worker bundle at `.output/server/index.mjs`
- static assets from `.output/public`

This means the following already execute at the edge:

- the Nuxt app shell
- server API routes
- Stream token signing
- host validation and Cloudflare Access enforcement middleware

### What changes for wildcard subdomains

For SaaS, the deployment shape should stay mostly the same. The main change is routing and hostname-aware tenant resolution.

Recommended changes later:

- Keep one shared Worker deployment for the entire product.
- Add wildcard routing so `*.dace.lol` resolves to the same Worker as `dace.lol`.
- Add a tenant lookup layer in the Worker so hostname drives runtime tenant selection.

Recommended hostname rule:

- `dace.lol` serves the marketing site and control plane.
- `*.dace.lol` serves individual tenant apps.

### What remains on the edge vs in SpacetimeDB

Recommended responsibility split:

Cloudflare Worker / Nuxt server:

- marketing site
- onboarding and provisioning control plane
- authenticated admin routes
- tenant lookup by hostname
- future billing webhooks
- future hardened auth/session flows
- Stream token signing

SpacetimeDB:

- couple chat state
- presence and typing state
- message and reaction state
- wallpaper state
- call event history
- per-tenant realtime data model

This keeps the Worker focused on orchestration and secrets, while SpacetimeDB remains the realtime state layer.

## SaaS Architecture Recommendation

### Recommended tenancy model

Default recommendation: one SpacetimeDB database per couple.

Why this should be the default:

- strongest product story for privacy
- clean isolation between couples
- easier support and debugging boundaries
- safer deletion/reset behavior per tenant
- simpler reasoning than a single shared multi-tenant chat database

Trade-off:

- provisioning becomes an operational workflow
- you will manage many small databases instead of one larger one

For this product, that is acceptable and aligns well with the "your own DACE" positioning.

### Proposed request flow

1. User visits `dace.lol`
2. User signs in with Google on the control plane
3. User creates one subdomain and configures their DACE instance in the dashboard
4. The dashboard collects the two participant names and both 4-digit PINs that will be used for the chat bootstrap
5. Control plane provisions a new tenant record and a matching SpacetimeDB database
6. User receives a subdomain like `alex-jamie.dace.lol`
7. Requests to that hostname resolve to the shared Worker
8. The Worker resolves hostname to tenant metadata
9. The frontend connects to the tenant's SpacetimeDB database
10. The two chat participants log in on the tenant app with their PINs and start chatting

### Planned tenant record interface

Standardize this record shape now for future implementation:

```ts
type TenantRecord = {
  subdomain: string;
  databaseName: string;
  status: 'pending' | 'active' | 'suspended' | 'failed';
  createdAt: string;
  provisioningError?: string;
};
```

Notes:

- `subdomain` is the customer-facing identifier.
- `databaseName` is the backing SpacetimeDB database.
- `status` should drive whether the Worker serves onboarding, active app access, or an error screen.
- `provisioningError` is optional and only used for failed setup states.

### Planned control-plane contract

Standardize this route contract now for future implementation:

- The Worker-side tenant provisioning route is the control-plane entry point.
- The route must be authenticated and server-only.
- During beta and waitlist testing, control-plane authentication is Google sign-in only.
- During beta and waitlist testing, one signed-in control-plane user can create only one tenant subdomain.
- It creates the tenant record first, then starts provisioning.
- Billing and provisioning must be decoupled so manual onboarding works before Stripe exists.

Recommended responsibilities of the future provisioning route:

- verify the Google-authenticated control-plane user
- enforce the one-subdomain-per-user beta rule
- validate requested subdomain
- accept and validate the two chat participant names and both PINs collected in the dashboard
- ensure first-visit ownership cannot bypass provisioning by either pre-seeding the initial tenant setup during provisioning or requiring a provisioning-bound setup token
- create tenant record with `pending` status
- trigger database provisioning and module publish
- update tenant record to `active` or `failed`
- return enough metadata for dashboard/onboarding polling

### Hostname resolution

Standardize this rule now:

- `dace.lol` is the shared marketing and dashboard surface.
- `*.dace.lol` is tenant traffic.
- Unknown subdomains should not silently fall back to the main product app.
- Unknown or failed tenants should render a controlled onboarding or error state, not a generic app shell.

### Storage for hostname mapping

Recommended first implementation:

- use a lightweight control-plane store for hostname to tenant mapping
- keep the mapping outside SpacetimeDB so tenant resolution works before tenant DB access exists

Good candidates later:

- Cloudflare KV for fast hostname lookup
- D1 for relational control-plane records

Recommended practical split:

- D1 as the primary control-plane system of record
- KV as an optional cache if lookup latency or scale makes it worthwhile

## Business Model and Go-To-Market

### Positioning

Core offer:

- every couple gets a private DACE at their own `*.dace.lol` subdomain
- same app experience, isolated data, and simple setup

Recommended product framing:

- "the app we built for us, now available for every couple"

That story is a marketing asset. Keep it central.

### Launch sequence

Recommended path:

1. Waitlist and private beta on `dace.lol` with Google sign-in
2. Signed-in users create one subdomain and configure the two chat participant names and PINs in the dashboard
3. Provisioning completes and the pair logs into the tenant app with their PINs
4. Lightweight paid beta once provisioning is reliable
5. Self-serve signup after auth and tenant hardening are in place

Why Google-authenticated beta first:

- the product already has early demand
- you can learn from real couples before pricing and billing are locked in
- the control plane needs account ownership before self-serve scaling
- it cleanly separates control-plane ownership from in-chat participant login
- it allows tenant bootstrap to be completed during provisioning instead of waiting for the first public visitor
- provisioning, support, and tenant lifecycle issues are easier to handle while each beta user has one controlled tenant

### Pricing direction

A practical starting model:

- free or heavily limited beta tier for early adopters and virality
- paid plan for hosted private subdomain experience
- optional lifetime plan only if support and retention costs remain low

Do not lock pricing in the codebase yet. First validate:

- setup completion rate
- weekly retention
- how often couples actually call or message after week one
- support burden per tenant

### Virality and retention

To avoid being a one-week trend, the product needs both a story loop and a usage loop.

Story loop:

- couples share that they made their own DACE
- creators talk about building or gifting one
- the relationship angle continues to generate content

Usage loop:

- recurring prompts or rituals
- visual personalization
- anniversary and memory features
- lightweight reasons to come back weekly

Recommended early retention bets:

- themes and wallpaper packs
- memory timeline or highlights
- simple shared rituals, prompts, or anniversary reminders
- PWA improvements and notification polish

## Security Review

This section is intentionally split into current strengths, current weaknesses, and the recommended hardening order.

### Security strengths already present in the repo

- Stream signing secret stays server-side in runtime config and Worker secrets.
- Stream tokens are minted by `server/api/stream-video-token.get.ts`, not by the client.
- SpacetimeDB reducers use `ctx.sender` rather than trusting client-passed identity values.
- Invalid auth and session flows throw `SenderError` in the SpacetimeDB module.
- `bootstrap_chat` refuses to re-run after the first successful setup.
- Cloudflare Access JWT verification exists and is implemented in `server/middleware/cloudflare-access.ts`.
- The SpacetimeDB reducers are deterministic and do not make network calls or use timers/randomness.

### Current weaknesses tied to concrete implementation details

#### 1. Weak PIN authentication

Current implementation:

- `spacetimedb/src/index.ts` enforces exactly four digits with `assertPin`.
- `views/Login.vue` and `components/AppContentLegacy.vue` also validate four-digit PINs in the UI.

Risk:

- 10,000 possible PINs is trivial to brute-force.
- There is no visible rate limiting, lockout, cooldown, or second factor in the current backend.

#### 2. Token persistence in `localStorage`

Current implementation:

- `app.vue` stores the SpacetimeDB auth token in `localStorage`.
- It also reads the token back from `localStorage` on reconnect.

Risk:

- Any XSS issue can expose a valid auth token.
- Once stolen, that token can be reused directly against the tenant database.

#### 3. Direct browser to SpacetimeDB connection

Current implementation:

- `app.vue` connects the browser client directly to the configured SpacetimeDB host and database.
- There is no Worker proxy or server mediation in front of the realtime connection.

Risk:

- If a client token is stolen, the attacker talks directly to SpacetimeDB.
- You have fewer opportunities for centralized rate limiting, WAF policy, or request validation.

#### 4. Partial Cloudflare Access coverage

Current implementation:

- `wrangler.jsonc` sets `NUXT_CLOUDFLARE_ACCESS_PROTECTED_HOSTS` to `dace.oladapo.workers.dev`.
- The middleware only enforces Access on configured protected hosts.

Risk:

- Protection is not automatically equivalent across all domains.
- A custom domain rollout can easily be less protected than the workers.dev hostname unless policy and config are kept aligned.

#### 5. Two-slot bootstrap model

Current implementation:

- The schema and reducers are fixed to `FIRST_SLOT` and `SECOND_SLOT`.
- `bootstrap_chat` creates exactly two users and cannot be rerun once accounts exist.

Risk:

- This is correct for the current app, but it means database ownership and bootstrap timing matter a lot.
- If a tenant database is created in the wrong state, the first successful visitor can control setup.

#### 6. Missing explicit response hardening

Current implementation:

- No CSP or other stricter response header setup is visible in `nuxt.config.ts` or server middleware.

Risk:

- The current token model makes XSS especially expensive.
- Basic header hardening would meaningfully reduce exposure for a public SaaS launch.

### Recommended hardening order

Do these in this order before a broad public launch:

1. Replace or strengthen the 4-digit PIN model
2. Reduce token exposure from `localStorage`
3. Add explicit security headers, especially CSP
4. Expand Cloudflare Access and host protection rules so workers.dev and custom domains are intentionally covered
5. Add provisioning and bootstrap ownership controls for tenant creation
6. Add abuse controls for login and provisioning flows

### Security baseline for launch

Standardize this launch bar now:

- authentication must be stronger than 4-digit PIN alone
- the control plane must use account-based authentication, with Google sign-in as the beta auth method
- token exposure must be reduced from the current `localStorage` approach
- both custom domain and workers.dev access policies must be intentional and explicit
- tenant provisioning must prevent accidental or hostile bootstrap races
- tenant setup must not be claimable by the first random visitor to the subdomain

## Trade-Offs, Cost Expectations, and Sustainability

### Why per-tenant databases are worth it

Benefits:

- strong isolation
- clearer privacy story
- simpler tenant deletion and reset logic
- fewer cross-tenant data leak risks

Costs:

- more provisioning complexity
- more operational metadata to track
- some additional tooling for tenant lifecycle management

For DACE, the product benefit is worth the extra control-plane work.

### Operational limits to watch

The real sustainability risk is not Cloudflare cost. It is operational sharp edges during growth:

- tenant provisioning failures
- subdomain collisions or bad naming rules
- support tickets from failed onboarding
- auth security incidents
- retention drop after the first viral wave

Infrastructure cost is likely to stay manageable much longer than product and support complexity.

### Cost buckets that matter

Primary cost drivers later:

- Cloudflare Worker requests and edge execution
- control-plane storage if you add D1, KV, or logs at scale
- SpacetimeDB plan and tenant count
- Stream Video usage if calls become frequent
- payment processor fees once billing is live
- support time

Short-term expectation:

- private beta should stay inexpensive
- early scale should be limited more by product ops and onboarding quality than infra cost

### Sustainability view

This can be sustainable if you build for retention, not just launch traffic.

The product stays alive if it becomes:

- easy to create
- meaningful to personalize
- reliable for a small private ritual between two people

The viral moment gets users in. The recurring emotional use case keeps them.

## Recommended Immediate Next Steps

Use `docs/turntosass-tasks.md` as the execution backlog.

In practical order:

1. finalize the SaaS docs and internal product framing
2. build private-beta tenant provisioning without Stripe
3. harden auth and token handling
4. only then add self-serve billing and public onboarding

That order matches the current codebase and keeps security work in front of scale.
