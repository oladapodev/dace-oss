# DACE Control Plane Handoff

Last updated: March 16, 2026

## What Is Implemented

This branch contains the first real SaaS control-plane foundation for DACE.

Completed in code:

- Google-authenticated control plane on `dace.lol`
- hostname-aware app bootstrapping in `app.vue`
- D1-backed tenant registry for subdomain ownership and status
- one-tenant-per-Google-user beta rule
- provisioning route that creates a tenant record in `pending`
- SpacetimeDB database publish + bootstrap flow from the Worker
- tenant status transitions: `pending`, `active`, `failed`
- guard screens for unknown and non-active tenant hosts
- wildcard-aware host matching in Cloudflare middleware
- repo docs and task backlog refreshed for the SaaS plan

## What Is Not Done Yet

- no production deploy was done in this session
- wildcard DNS routing for `*.dace.lol` is not verified live yet
- Google OAuth was configured in code and env, but full browser sign-in has not been tested end to end on the live domain in this session
- public launch security hardening work has not started yet
- Stripe and self-serve billing are not started

## Current Task Status

From `docs/turntosass-tasks.md`:

- Phase 0 is complete
- Tasks `1.0`, `1.1`, `1.2`, `1.3`, and `1.5` are implemented in code
- Task `1.4` is still pending because wildcard routing and live domain verification were intentionally paused before deploy

## Main Files Added or Updated

### App routing and runtime

- `app.vue`
- `nuxt.config.ts`
- `wrangler.jsonc`
- `server/middleware/cloudflare-access.ts`

### Control plane UI

- `components/control/ControlPlaneDashboard.vue`
- `components/control/TenantPendingScreen.vue`
- `components/control/UnknownTenantScreen.vue`

### Control plane server routes

- `server/api/app-context.get.ts`
- `server/api/auth/google/start.get.ts`
- `server/api/auth/google/callback.get.ts`
- `server/api/auth/logout.post.ts`
- `server/api/control-plane/dashboard.get.ts`
- `server/api/control-plane/provision.post.ts`

### Control plane server utilities

- `server/utils/host.ts`
- `server/utils/google-auth.ts`
- `server/utils/control-plane-session.ts`
- `server/utils/control-plane.ts`
- `types/control-plane.ts`

### Docs refreshed

- `docs/turntosass.md`
- `docs/turntosass-tasks.md`
- `AGENT.md`

## How The Current Flow Works

### 1. Control-plane detection

- `app.vue` calls `/api/app-context`
- if the host is a control-plane host, the dashboard renders
- if the host is a tenant host, the app resolves the subdomain against D1
- unknown hosts get a controlled unknown-tenant screen
- `pending` and `failed` tenants do not mount the chat app

### 2. Google sign-in

- `/api/auth/google/start` creates a short-lived state cookie and redirects to Google
- `/api/auth/google/callback` exchanges the code, verifies the Google identity, and creates the signed control-plane session cookie
- control-plane session logic lives in `server/utils/control-plane-session.ts`

### 3. Tenant provisioning

- dashboard POSTs to `/api/control-plane/provision`
- route requires a valid Google control-plane session
- D1 enforces one tenant per Google user in beta
- D1 also enforces subdomain uniqueness
- the route writes the tenant as `pending`
- the Worker publishes the SpacetimeDB module for `dace-<subdomain>`
- the Worker bootstraps the two chat names and the two PINs
- on success, the tenant becomes `active`
- on failure, the tenant becomes `failed` with `provisioningError`

### 4. Tenant app access

- once a tenant is `active`, the tenant host mounts the regular chat app
- the two configured chat participants then log in with the two 4-digit PINs
- because bootstrap happens during provisioning, a random first visitor should not be able to seize setup

## Important Decisions In This Branch

- `dace.lol` is the beta control plane
- `*.dace.lol` is tenant traffic
- Google auth is only for the control plane during beta
- tenant app auth is still the current PIN system
- D1 is the control-plane system of record
- one SpacetimeDB database per couple remains the recommended SaaS model

## Validation Already Run

These checks passed locally:

- `~/.bun/bin/bun run type-check`
- `~/.bun/bin/bun run test run`
- `~/.bun/bin/bun run build`

The production build blocker that existed earlier is fixed.

## Important Environment Requirements

These values are expected, but their actual secrets should stay out of git:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `CONTROL_PLANE_SESSION_SECRET`
- `CONTROL_PLANE_HOSTS`
- `TENANT_BASE_DOMAIN`

Also required in Cloudflare:

- D1 binding `CONTROL_PLANE_DB`
- Worker secrets for the Google and session values above
- final wildcard routing for `*.dace.lol`

## Known Risks And Gaps

- tenant app auth is still 4-digit PIN based
- tenant app still persists SpacetimeDB auth token in `localStorage`
- wildcard DNS and live route verification were not completed
- the current control-plane provisioning flow has not yet been exercised end to end against the live domain in this session
- no explicit CSP or hardening headers were added yet

## Recommended Next Steps

1. Create a fresh continuation branch from this work if needed and avoid mixing deploy experiments into unrelated code changes.
2. Verify Cloudflare wildcard DNS and route setup for `*.dace.lol`.
3. Deploy only after confirming the branch state is committed and pushed.
4. Smoke-test:
   - `dace.lol`
   - Google sign-in
   - dashboard provisioning
   - tenant pending state
   - tenant activation
   - tenant PIN login
5. After the live flow works, continue with Phase 2 security hardening.
