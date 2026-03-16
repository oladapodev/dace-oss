# Implementation Log: March 16, 2026

This file is a memory-safe restart log for another Codex instance.

## Goal Of This Session

Start implementing the SaaS transition plan without changing the core chat product yet.

The focus was:

- make `dace.lol` the beta control plane
- add Google-authenticated owner access
- add tenant metadata storage
- add tenant provisioning
- keep track of completed task backlog items

## What Was Built

### Control plane

- Added a control-plane dashboard component for signed-out and signed-in states.
- Dashboard collects:
  - subdomain
  - first chat name
  - first PIN
  - second chat name
  - second PIN
- Dashboard shows tenant status and provisioning errors.

### Hostname-aware runtime

- Added `server/api/app-context.get.ts` to classify requests as:
  - control plane
  - tenant
  - unknown
- Updated `app.vue` to render:
  - dashboard for control-plane requests
  - pending/failed tenant guard screens
  - unknown-tenant screen
  - the regular Spacetime app only for active tenants

### Google auth

- Added Google OAuth start and callback routes.
- Added signed control-plane cookie session handling.
- Google identity drives tenant ownership in beta.

### Control-plane storage

- Chose D1 as the control-plane metadata store.
- Added lazy schema creation for the `control_plane_tenants` table.
- Stored:
  - subdomain
  - database name
  - owner subject
  - owner email
  - status
  - created timestamp
  - provisioning error
  - first and second chat names

### Tenant provisioning

- Added `server/api/control-plane/provision.post.ts`.
- Added server utility flow in `server/utils/control-plane.ts`.
- Provisioning logic:
  - requires Google session
  - validates subdomain
  - validates names
  - validates 4-digit PINs
  - enforces one tenant per signed-in beta user
  - allows retry only for the same failed tenant
  - writes tenant record in `pending`
  - publishes the SpacetimeDB module
  - bootstraps names and PINs
  - updates tenant to `active` or `failed`

## Important Fixes Made During The Session

### Build fix: Spacetime bundle loading

Initial attempt:

- `server/utils/control-plane.ts` imported `../../spacetimedb/dist/bundle.js?raw`

Problem:

- Nitro build failed because the raw import was treated as a literal file path in the server bundle

Fix:

- exposed `spacetimedb/dist` as Nitro public assets under `/__spacetimedb`
- changed provisioning code to fetch `/__spacetimedb/bundle.js` at runtime

Files involved:

- `nuxt.config.ts`
- `server/utils/control-plane.ts`

### Build fix: optional PWA config typing

Problem:

- `vue-tsc` failed because `pwa` was present even when the PWA module was conditionally disabled

Fix:

- moved the PWA config behind a conditional spread

File involved:

- `nuxt.config.ts`

## Validation Results

Passed:

- `~/.bun/bin/bun run type-check`
- `~/.bun/bin/bun run test run`
- `~/.bun/bin/bun run build`

Not completed:

- no production deploy in the final state of this session
- no live end-to-end Google sign-in test
- no live tenant provisioning test

## Cloudflare And CLI Notes

Confirmed working CLI paths in this shell:

- Bun: `~/.bun/bin/bun`
- Bunx: `~/.bun/bin/bunx`
- Wrangler: `~/.bun/bin/bunx wrangler`
- SpacetimeDB CLI: `~/.local/bin/spacetime`

Important caveat:

- `~/.wrangler/bin/wrangler` is still not the reliable path here because it expects `node` on `PATH`

## Git Notes

The work in this session touched:

- docs
- Nuxt runtime config
- Worker routing and middleware
- control-plane server routes
- control-plane server utilities
- new control-plane UI components

If another instance continues from here, it should:

1. read `docs/implementation-handoff.md`
2. read `docs/turntosass-tasks.md`
3. check git status
4. avoid deploy steps unless explicitly requested again

## Live Infra Status At The End Of This Session

- code-side wildcard route entry exists in `wrangler.jsonc`
- D1 binding config exists in `wrangler.jsonc`
- build output is healthy
- live deploy was intentionally paused
- wildcard live routing is still unverified

## Best Next Move

The safest next task is to continue from the backlog without deploying blindly:

1. commit and push this branch
2. if needed, confirm Cloudflare dashboard wildcard DNS state
3. then continue with the next implementation slice or a controlled deploy step in a separate turn
