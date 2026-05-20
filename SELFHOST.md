# DACE Self-Host Guide

This repo is a self-hostable snapshot of DACE from commit `a8fbbe1`.

It still uses SpacetimeDB. That is intentional. The production DACE app moved to
Cloudflare D1 and Durable Objects later, but this snapshot keeps the original
SpacetimeDB implementation for local/self-host use.

## What This Snapshot Includes

- Nuxt app for the DACE web experience.
- SpacetimeDB module in `spacetimedb/`.
- Generated TypeScript bindings in `module_bindings/`.
- Cloudflare Worker configuration in `wrangler.jsonc`.
- Local/provisioning helpers from the pre-Cloudflare-migration app.

## Requirements

- Bun
- Node.js
- SpacetimeDB CLI
- Rust/Cargo for publishing or regenerating the SpacetimeDB module
- Wrangler, if you want to deploy the Nuxt Worker

## Local Development

Install dependencies:

```bash
bun install
```

Start the Nuxt app:

```bash
bun run dev
```

By default the old app expects SpacetimeDB settings. Configure these values in
your local environment:

```bash
SPACETIMEDB_HOST=localhost:3000
SPACETIMEDB_DB_NAME=dace
VITE_SPACETIMEDB_HOST=localhost:3000
VITE_SPACETIMEDB_DB_NAME=dace
```

If your local server uses a different host or database name, use that instead.

## SpacetimeDB

Publish the module to your local SpacetimeDB server:

```bash
bun run spacetime:publish:local
```

Regenerate bindings after changing `spacetimedb/`:

```bash
bun run spacetime:generate
```

The app code imports generated bindings from `module_bindings/`. Keep those in
sync with the SpacetimeDB module when you change reducers or tables.

## Deployment Notes

This snapshot is not the current hosted DACE production stack. It is the
SpacetimeDB version for self-hosting.

If deploying publicly, review and set your own secrets:

- `SPACETIMEDB_HOST`
- `SPACETIMEDB_DB_NAME`
- `SPACETIMEDB_PROVISIONING_TOKEN`
- Google OAuth credentials, if using the control plane login
- Stream/Giphy/push-related keys, if enabling those features

Do not reuse production `dace.lol` secrets in a self-hosted instance.

## Verification

Run the basic checks:

```bash
bun run type-check
bun run build
```

For production use, also test:

- tenant provisioning
- participant PIN login
- message send/receive
- reactions and read receipts
- wallpaper updates
- calls, if Stream credentials are configured

## Relationship To Hosted DACE

Hosted DACE now uses a newer Cloudflare-native architecture. This OSS snapshot
exists as a stable reference point for the original SpacetimeDB experiment and
for anyone who wants to self-host that version.
