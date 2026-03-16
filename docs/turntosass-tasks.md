# DACE SaaS Task Backlog

Last updated: March 16, 2026

This backlog turns the SaaS strategy into an execution sequence. It is intentionally phased so the team can ship a private beta first, harden the risky parts second, and only then open self-serve provisioning to the public.

Progress legend:

- `[x]` implemented in repo
- `[ ]` still pending
- external dashboard or DNS work can still be required even when the code path is implemented

## Locked Decisions

These decisions are standardized here so implementation does not drift:

- One SpacetimeDB database per couple is the default SaaS architecture.
- `dace.lol` is the marketing and control-plane host.
- `*.dace.lol` is tenant traffic.
- During beta and waitlist testing, control-plane auth is Google sign-in only.
- During beta and waitlist testing, each signed-in control-plane user can create exactly one tenant subdomain.
- Hostname resolution returns a tenant record with `subdomain`, `databaseName`, `status`, `createdAt`, and optional `provisioningError`.
- The Worker-side tenant provisioning route is the control-plane entry point.
- Billing and provisioning are decoupled so manual beta onboarding works before Stripe exists.
- Security hardening is required before broad public launch.

## Shared Future Interfaces

### Tenant record

```ts
type TenantRecord = {
  subdomain: string;
  databaseName: string;
  status: 'pending' | 'active' | 'suspended' | 'failed';
  createdAt: string;
  provisioningError?: string;
};
```

### Provisioning route contract

Future route behavior:

- authenticated server route
- accepts only Google-authenticated control-plane users during beta
- accepts requested tenant metadata
- accepts the two chat participant names configured in the dashboard
- enforces one tenant per signed-in user during beta
- pre-seeds initial tenant setup data or issues a provisioning-bound setup token so first-visit takeover is impossible
- creates tenant record in `pending`
- triggers database provisioning and module publish
- updates status to `active` or `failed`
- never depends on Stripe to work

## Phase 0: Documentation Alignment and Launch Decision Prep

### [x] Task 0.1: Finalize strategy docs

- Objective: keep the SaaS plan, deployment model, trade-offs, and security posture in a repo-owned source of truth.
- Systems/files likely affected: `docs/turntosass.md`, `docs/turntosass-tasks.md`, `AGENT.md`
- Dependencies: none
- Acceptance criteria:
  - strategy doc matches the current repo accurately
  - task backlog is phased and dependency ordered
  - `AGENT.md` reflects current structure and risks
- Security notes:
  - current auth and token risks must be called out explicitly

### [x] Task 0.2: Decide private beta operating model

- Objective: define how the first 20 to 100 couples are onboarded before self-serve automation.
- Systems/files likely affected: `docs/turntosass.md`, future internal ops docs
- Dependencies: Task 0.1
- Acceptance criteria:
  - beta access is defined around Google-authenticated users on `dace.lol`
  - each beta user is limited to one subdomain and one DACE instance
  - support owner and turnaround expectations are written down
  - provisioning path works without billing
- Security notes:
  - control-plane ownership must be tied to a real signed-in account from day one

### [x] Task 0.3: Decide Google auth provider details

- Objective: lock the beta control-plane auth implementation before provisioning work starts.
- Systems/files likely affected: future auth routes, `nuxt.config.ts`, `wrangler.jsonc`, auth docs
- Dependencies: Task 0.1
- Acceptance criteria:
  - Google sign-in is the only supported control-plane auth method for beta
  - session ownership model is documented for `dace.lol`
  - allowed callback URLs and environment variables are defined
- Security notes:
  - auth secrets and callbacks must remain server-side and environment-driven

### [x] Task 0.4: Choose control-plane data store

- Objective: lock the first control-plane storage choice for tenant records and hostname resolution.
- Systems/files likely affected: `wrangler.jsonc`, future server routes, future migrations/docs
- Dependencies: Task 0.1
- Acceptance criteria:
  - D1 is selected as the system of record for tenant metadata
  - KV is either deferred or explicitly chosen as a cache only
  - the team agrees on where provisioning status is stored
- Security notes:
  - tenant records must not be readable or writable from the client

## Phase 1: Private Beta SaaS Foundation Without Stripe

### [x] Task 1.0: Add Google-authenticated control plane on `dace.lol`

- Objective: make `dace.lol` the signed-in dashboard where beta users create and manage their single DACE instance.
- Systems/files likely affected: future auth routes, future landing/dashboard pages, `nuxt.config.ts`, future middleware
- Dependencies: Tasks 0.2 and 0.3
- Acceptance criteria:
  - users can sign in with Google on `dace.lol`
  - unauthenticated users cannot access the tenant creation dashboard
  - the control plane recognizes the signed-in owner identity for provisioning
  - the dashboard can collect the tenant subdomain plus the two chat participant names and PINs
- Security notes:
  - only server-verified Google sessions should authorize tenant creation

### [x] Task 1.1: Add hostname-aware app bootstrapping

- Objective: make the Worker resolve tenant context from the request hostname.
- Systems/files likely affected: `app.vue`, `nuxt.config.ts`, future server utilities or middleware, `wrangler.jsonc`
- Dependencies: Task 0.4
- Acceptance criteria:
  - `dace.lol` is treated as the control-plane host
  - `*.dace.lol` attempts tenant resolution
  - unknown tenants return a controlled response
  - the frontend no longer relies on one hardcoded public database name for all hosts
- Security notes:
  - unknown tenants must not leak another tenant's database settings

### [x] Task 1.2: Introduce tenant metadata storage

- Objective: store and read tenant records independently from tenant chat data.
- Systems/files likely affected: `wrangler.jsonc`, future server utilities, future schema or migration files for the control plane
- Dependencies: Task 0.4
- Acceptance criteria:
  - tenant record shape matches the locked interface
  - hostname lookup returns tenant metadata reliably
  - provisioning status can be queried and updated
  - tenant ownership is tied to the Google-authenticated control-plane user
- Security notes:
  - writes are server-only
  - reads exposed to the app are filtered to the minimum data needed

### [x] Task 1.3: Build the provisioning control-plane route

- Objective: create the server entry point that provisions new tenant environments.
- Systems/files likely affected: future `server/api` routes, server utilities, `wrangler.jsonc`, deployment docs
- Dependencies: Tasks 1.0, 1.1, and 1.2
- Acceptance criteria:
  - Google-authenticated route creates a tenant in `pending`
  - route enforces one tenant per signed-in beta user
  - route stores or forwards the two dashboard-configured chat participant names and PINs needed for initial setup
  - route prevents first-visitor takeover by pre-seeding the tenant setup or by requiring a provisioning-bound setup token
  - route triggers database creation and module publish
  - tenant status becomes `active` on success
  - tenant status becomes `failed` with `provisioningError` on failure
- Security notes:
  - route must require server-side Google session validation
  - route must validate subdomain format and uniqueness
  - route must prevent repeated provisioning races
- Implementation status:
  - verified locally on March 16, 2026 with signed-in control-plane sessions, active tenant records, and localhost tenant URL generation

### [ ] Task 1.4: Add wildcard domain routing

- Objective: route all tenant subdomains to the shared Worker.
- Systems/files likely affected: `wrangler.jsonc`, Cloudflare dashboard configuration, deployment docs
- Dependencies: Task 1.1
- Acceptance criteria:
  - wildcard routing is configured for `*.dace.lol`
  - `dace.lol` and tenant subdomains resolve intentionally
  - certificate handling is verified for the chosen Cloudflare setup
- Security notes:
  - wildcard exposure should not enable unknown-subdomain takeover

### [x] Task 1.5: Create private beta onboarding flow

- Objective: let a signed-in beta user create and configure one DACE instance from the `dace.lol` control plane before billing exists.
- Systems/files likely affected: future landing page/dashboard components, future server routes, docs
- Dependencies: Task 1.3
- Acceptance criteria:
  - signed-in user can request one subdomain from `dace.lol`
  - signed-in user can configure the two chat participant names and the two PINs in the dashboard
  - user receives the tenant subdomain and provisioning status
  - once provisioning is complete, the two participants can enter the tenant app and log in with their PINs
  - support flow exists for failed or delayed provisioning
- Security notes:
  - beta users must not be able to create multiple tenants or claim an existing subdomain
  - tenant setup must already be bound to the provisioning flow before the public subdomain is visited
- Implementation status:
  - verified locally on March 16, 2026 through Google sign-in, dashboard form submission, tenant status updates, and tenant-host resolution on `*.localhost`

## Phase 2: Security Hardening

### [x] Task 2.1: Replace or strengthen PIN-based auth

- Objective: move beyond the current 4-digit PIN model before public launch.
- Systems/files likely affected: `spacetimedb/src/index.ts`, `views/Login.vue`, `components/screens/ChatBootstrapScreen.vue`, `components/AppContentLegacy.vue`, tests
- Dependencies: Phase 1 foundation complete
- Acceptance criteria:
  - auth is stronger than 4 digits alone
  - backend validates the new auth model
  - login abuse protections are defined and enforced
- Security notes:
  - brute-force protection is mandatory
  - the backend, not just the UI, must enforce the new rules
- Implementation status:
  - backend PIN login now enforces server-side cooldowns, failed-attempt tracking, and timed lockouts in `spacetimedb/src/index.ts`

### Task 2.2: Reduce token exposure

- Objective: remove or reduce reliance on long-lived auth tokens in `localStorage`.
- Systems/files likely affected: `app.vue`, future server auth/session routes, future middleware
- Dependencies: Task 2.1
- Acceptance criteria:
  - token handling no longer relies solely on `localStorage`
  - reconnect behavior remains stable
  - auth/session expiration behavior is documented
- Security notes:
  - protecting against XSS-driven token theft is the primary reason for this task

### [x] Task 2.3: Add explicit security headers

- Objective: harden the public web surface before broader exposure.
- Systems/files likely affected: `nuxt.config.ts`, future server middleware
- Dependencies: Task 2.2
- Acceptance criteria:
  - CSP is defined and tested against current scripts/assets
  - other response hardening headers are added intentionally
  - the app still loads and functions correctly on Cloudflare Workers
- Security notes:
  - CSP should be designed around current third-party integrations, not bolted on blindly
- Implementation status:
  - explicit security headers and a CSP are now applied in `server/middleware/security-headers.ts`
  - verified locally on March 16, 2026 against both control-plane and tenant-host responses
  - production build passed after the middleware was added

### Task 2.4: Unify Cloudflare Access and host protection

- Objective: make protection rules explicit across workers.dev, custom domains, and admin surfaces.
- Systems/files likely affected: `server/middleware/cloudflare-access.ts`, `nuxt.config.ts`, `wrangler.jsonc`, Cloudflare Zero Trust config
- Dependencies: Task 1.4
- Acceptance criteria:
  - protected hosts are defined intentionally
  - custom domain and workers.dev behavior is documented and tested
  - admin/provisioning routes are protected appropriately
- Security notes:
  - do not rely on implicit domain behavior

### [x] Task 2.5: Add tenant bootstrap ownership controls

- Objective: prevent tenant setup races and accidental ownership issues.
- Systems/files likely affected: future provisioning routes, `spacetimedb/src/index.ts`, future onboarding UI
- Dependencies: Task 1.3
- Acceptance criteria:
  - newly provisioned tenants have a controlled setup path
  - unauthorized first visitors cannot seize tenant initialization
  - tenant status reflects setup completion clearly
- Security notes:
  - this closes the current two-slot bootstrap takeover risk in a SaaS context
  - acceptable implementations are provisioning-time pre-seeding or a provisioning-bound setup token gate
- Implementation status:
  - provisioning now seeds tenant setup during the control-plane flow, and reducers still reject second bootstrap attempts once accounts exist

## Phase 3: Payments and Self-Serve Provisioning

### Task 3.1: Add pricing and checkout model

- Objective: introduce billing once private beta provisioning and security work are proven.
- Systems/files likely affected: landing page, pricing UI, future billing routes, docs
- Dependencies: Phase 2 complete
- Acceptance criteria:
  - pricing is visible on `dace.lol`
  - checkout path exists for the chosen plan model
  - billing states are represented in the control plane
- Security notes:
  - payment confirmation must not be the only source of truth for tenant activation

### Task 3.2: Connect billing to provisioning lifecycle

- Objective: let billing trigger the same provisioning flow already used in private beta.
- Systems/files likely affected: future billing webhooks, provisioning route, control-plane store
- Dependencies: Task 3.1
- Acceptance criteria:
  - paid users enter the same tenant provisioning pipeline
  - retry behavior exists for webhook or provisioning failure
  - billing and provisioning remain decoupled internally
- Security notes:
  - webhooks must be verified server-side

### Task 3.3: Build a minimal customer dashboard

- Objective: give couples a simple control plane for tenant state, link retrieval, and support.
- Systems/files likely affected: future dashboard routes/pages/components, server APIs
- Dependencies: Tasks 3.1 and 3.2
- Acceptance criteria:
  - users can see provisioning status
  - users can retrieve their tenant URL
  - users can recover from common onboarding issues without manual support
- Security notes:
  - dashboard access needs proper customer authentication, not just tenant hostname access

## Phase 4: Retention and Growth Features

### Task 4.1: Ship personalization features with repeat-use value

- Objective: increase ongoing weekly usage beyond the initial novelty spike.
- Systems/files likely affected: chat UI, wallpaper/theme features, future backend tables/reducers, docs
- Dependencies: Phase 3 complete
- Acceptance criteria:
  - at least one recurring personalization loop is live
  - the feature feels meaningful for couples, not just cosmetic clutter
- Security notes:
  - user-generated content inputs must be reviewed for XSS risk

### Task 4.2: Add milestone or memory features

- Objective: create durable emotional value that keeps couples returning.
- Systems/files likely affected: future frontend views, future SpacetimeDB tables/reducers, docs
- Dependencies: Task 4.1
- Acceptance criteria:
  - feature supports repeat visits over months, not just setup week
  - data model is compatible with per-tenant isolation
- Security notes:
  - retention features must not expose cross-tenant or guest-visible data

### Task 4.3: Build a lightweight referral loop

- Objective: turn the product story into ongoing acquisition.
- Systems/files likely affected: landing page, dashboard, growth content systems, future analytics
- Dependencies: Phase 3 complete
- Acceptance criteria:
  - users can share or gift DACE in a way that fits the brand
  - referral mechanism does not confuse main-site and tenant-site responsibilities
- Security notes:
  - referral links and claim flows must validate ownership and avoid subdomain collisions

## Acceptance Checklist for This Backlog

This backlog is complete only if:

- phases can be implemented in order without major product decisions left unresolved
- Phase 1 does not require Stripe
- Phase 2 is clearly required before broad public launch
- public hostname rules are unambiguous
- tenant record and provisioning interfaces remain consistent across future implementation work
