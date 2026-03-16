# SPACETRY AGENT INSTRUCTIONS

Last updated: March 16, 2026
Project: `spacetry` (Nuxt SSR + Cloudflare Workers + SpacetimeDB 2.0 + Stream Video + GIPHY)

## Current Product State

This repo is a private two-person chat and calling app that is now being documented for a future SaaS transition.

The current shipped app includes:

- Google-authenticated control plane on `dace.lol`
- hostname-aware tenant routing for `*.dace.lol`
- first-run bootstrap for exactly two chat accounts
- 4-digit PIN login
- realtime chat over SpacetimeDB
- presence and typing state
- emoji reactions
- GIF sending
- shared wallpaper state
- Stream Video voice and video calling
- Cloudflare Worker SSR deployment
- optional Cloudflare Access enforcement for protected hosts

The SaaS strategy source of truth is:

- `docs/turntosass.md`

The phased execution backlog is:

- `docs/turntosass-tasks.md`

## Current Codebase Structure

```text
spacetry/
├── assets/
│   ├── css/
│   │   └── main.css
│   └── img/
├── components/
│   ├── AppContent.vue                  # alternate app shell, not the current entry
│   ├── AppContentLegacy.vue            # current top-level chat/login/bootstrap flow
│   ├── calls/
│   │   └── CallPanel.vue
│   ├── control/
│   │   ├── ControlPlaneDashboard.vue
│   │   ├── TenantPendingScreen.vue
│   │   └── UnknownTenantScreen.vue
│   ├── chat/
│   │   ├── ChatMessageList.vue
│   │   ├── EmojiPicker.vue
│   │   └── GifPicker.vue
│   └── screens/
│       └── ChatBootstrapScreen.vue
├── composables/
│   ├── useGiphy.ts
│   ├── useNotifications.ts
│   └── useStreamVideo.ts
├── docs/
│   ├── turntosass.md
│   └── turntosass-tasks.md
├── module_bindings/                    # generated SpacetimeDB bindings, do not hand edit
├── server/
│   ├── api/
│   │   ├── app-context.get.ts
│   │   ├── control-plane/
│   │   ├── auth/
│   │   └── stream-video-token.get.ts
│   └── middleware/
│       └── cloudflare-access.ts
├── server/utils/
│   ├── control-plane-session.ts
│   ├── control-plane.ts
│   ├── google-auth.ts
│   └── host.ts
├── spacetimedb/
│   └── src/
│       └── index.ts
├── test/
│   ├── chat-utils.test.ts
│   └── setup.ts
├── types/
│   └── control-plane.ts
├── utils/
├── views/
│   ├── Chat.vue
│   ├── Login.vue
│   ├── PostLoginCarousel.vue
│   └── PreLoginPreloader.vue
├── app.vue
├── nuxt.config.ts
├── wrangler.jsonc
├── package.json
├── README.md
├── AGENTS.md                           # repo-wide SpacetimeDB rules
└── AGENT.md                            # this file
```

## Runtime Flow

### App entry

- `app.vue` now branches by hostname-aware app context:
  - control plane on `dace.lol`
  - tenant pending/failed guard screens for non-active tenants
  - the realtime chat app only for active tenant hosts
- For active tenant hosts, `app.vue` uses `SpacetimeDBProvider`.
- It derives the SpacetimeDB host from runtime config and the database name from the resolved tenant record.
- It currently persists the SpacetimeDB auth token in `localStorage`.

### Current top-level UI flow

`components/AppContentLegacy.vue` is the current active shell mounted from `app.vue`.

It drives this sequence:

1. pre-login preloader
2. bootstrap screen when no accounts exist
3. login when accounts exist but the current identity is not authenticated
4. post-login transition
5. main chat room

Important note:

- `components/AppContent.vue` exists, but `app.vue` is currently mounting `AppContentLegacy.vue`.

## Backend and Server Responsibilities

### Cloudflare Worker and Nuxt server

- `wrangler.jsonc` defines the Worker entry, assets directory, compatibility settings, routes, and runtime vars.
- Deployment is Cloudflare Worker SSR, not Cloudflare Pages.
- `server/api/app-context.get.ts` resolves whether the current request is for the control plane, an active tenant, or an unknown/pending tenant host.
- `server/api/auth/google/*` handles Google OAuth for the control plane.
- `server/api/control-plane/*` handles dashboard state and tenant provisioning.
- `server/middleware/cloudflare-access.ts` handles:
  - host canonicalization
  - wildcard host matching for `*.dace.lol`
  - optional Cloudflare Access JWT enforcement
- `server/api/stream-video-token.get.ts` signs Stream Video tokens server-side.
- `server/utils/control-plane.ts` owns the D1-backed tenant registry and Spacetime provisioning flow.
- `server/utils/control-plane-session.ts` owns signed control-plane session cookies.
- `server/utils/google-auth.ts` owns Google token exchange and OIDC verification.

### SpacetimeDB module

`spacetimedb/src/index.ts` contains both schema and reducer logic.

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

Implementation constraints:

- reducers are transactional and deterministic
- auth is based on `ctx.sender`
- the app is hardcoded for exactly two account slots
- the initial bootstrap can only happen once per database

## Deployment Notes

- Build with `nuxt build`.
- The Worker bundle is `.output/server/index.mjs`.
- Static assets are served from `.output/public`.
- Deploy with Wrangler using `wrangler.jsonc`.
- `workers_dev` is enabled.
- The current custom domain route is `dace.lol`.
- `wrangler.jsonc` now includes the code-side wildcard route entry for `*.dace.lol`, but Cloudflare DNS and route setup still need to be completed in the dashboard.

## CLI Access in This Environment

This shell may not have the expected JS and infra tools on `PATH`, so future agents should prefer the confirmed direct binary paths below when commands appear to be missing.

Confirmed working direct binaries:

- Bun: `~/.bun/bin/bun`
  - `~/.bun/bin/bun --version` works and reports `1.3.9`
- Bunx: `~/.bun/bin/bunx`
  - `~/.bun/bin/bunx --version` works and reports `1.3.9`
  - `~/.bun/bin/bunx wrangler --version` works and reports `4.73.0`
  - this is the preferred Cloudflare CLI path in this shell
- Wrangler install directory: `~/.wrangler/bin/wrangler`
  - even after upgrading Wrangler, invoking this binary directly still fails in this shell because it resolves through `/usr/bin/env node`
  - use `~/.bun/bin/bunx wrangler ...` instead of calling the direct binary here
- SpacetimeDB CLI: `~/.local/bin/spacetime`
  - `~/.local/bin/spacetime server list` works
  - `~/.local/bin/spacetime version` is a subcommand group, not a single-shot version flag

Observed shell caveats during verification:

- `wrangler` is not currently available on `PATH`
- `bun` is not currently available on `PATH`
- `node` is not currently available on `PATH`
- `npx` is not currently available on `PATH`

Practical guidance:

- If a normal command fails with `command not found`, retry with the direct binary path before assuming the tool is unavailable.
- For Cloudflare work in this environment, prefer `~/.bun/bin/bunx wrangler ...`.
- For SpacetimeDB work in this environment, prefer `~/.local/bin/spacetime ...`.
- `~/.wrangler/bin/wrangler` is not the preferred invocation path here unless `node` is also put on `PATH`.

## Current Risks

Future agents should keep these in mind before suggesting public launch work:

- Auth is still based on a 4-digit PIN.
- Tenant setup now happens during control-plane provisioning, so future changes must preserve the first-visitor takeover protection.
- `app.vue` stores the SpacetimeDB auth token in `localStorage`.
- The browser connects directly to SpacetimeDB.
- Cloudflare Access protection is config-driven and currently scoped to explicitly protected hosts.
- The schema is intentionally fixed to a two-person model.
- No explicit CSP or broader response hardening is visible yet.

## Temporary Local Mock Provisioning

This repo currently includes a temporary local-only bypass for tenant provisioning:

- Flag: `LOCAL_MOCK_PROVISIONING=true`
- Scope: only localhost-style development hosts (`localhost`, `127.0.0.1`, `dace.lol` in local Wrangler flow)
- Effect: skips real SpacetimeDB publish/bootstrap and marks tenant as `active`
- Location: `server/utils/control-plane.ts` (`LOCAL_MOCK_PROVISIONING_REMOVE_AFTER_BETA` marker)

Removal checklist:

1. Remove `isLocalMockProvisioningEnabled()` in `server/utils/control-plane.ts`.
2. Remove the `if (isLocalMockProvisioningEnabled(event))` branch in `provisionTenant()`.
3. Remove `localMockProvisioning` from `nuxt.config.ts` runtime config.
4. Remove this section from `AGENT.md` and the matching note in `AGENTS.md`.

## Editing Rules

- Follow `AGENTS.md` for SpacetimeDB-specific constraints.
- Do not edit `module_bindings/` by hand. Regenerate them if schema changes require it.
- Do not claim a SaaS feature is implemented unless it exists in this repo today.
- Keep Cloudflare Worker SSR assumptions intact unless the task explicitly changes deployment.
- Keep reducers deterministic and aligned with SpacetimeDB 2.0 rules.
- Do not commit local-only secrets or `.env.local`.

## Useful Commands

```bash
bun run build
bun run lint
bun run type-check
bun run test run
spacetime generate --lang typescript --out-dir module_bindings --module-path spacetimedb
spacetime publish --module-path spacetimedb --server maincloud
wrangler deploy
```
