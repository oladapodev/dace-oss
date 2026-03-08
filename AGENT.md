# SPACETRY AGENT INSTRUCTIONS

Last updated: March 8, 2026
Project: `spacetry` (Nuxt 4 + SpacetimeDB 2.0 + Stream Video + GIPHY)

## Current Product State

This repo is no longer the default SpacetimeDB demo.

It now contains a private two-person chat app with:
- first-run bootstrap for exactly 2 chat accounts
- 4-digit PIN login
- real-time text chat over SpacetimeDB
- typing status
- online/offline presence
- browser notifications
- emoji insertion
- GIPHY search and GIF sending
- Stream Video voice/video calling

## Current Folder Structure

```text
spacetry/
├── assets/
│   └── css/
│       └── main.css
├── components/
│   ├── AppContent.vue                  # app state shell
│   ├── calls/
│   │   └── CallPanel.vue              # raw call controls + media elements
│   ├── chat/
│   │   ├── ChatMessageList.vue        # message list
│   │   ├── EmojiPicker.vue            # emoji buttons
│   │   └── GifPicker.vue              # GIF search/results
│   └── screens/
│       ├── ChatBootstrapScreen.vue    # first-run account bootstrap
│       ├── ChatLoginScreen.vue        # PIN login screen
│       └── ChatRoomScreen.vue         # main chat screen
├── composables/
│   ├── useGiphy.ts
│   ├── useNotifications.ts
│   └── useStreamVideo.ts
├── module_bindings/                   # AUTO-GENERATED: never hand edit
├── server/
│   └── api/
│       └── stream-video-token.get.ts  # Stream token endpoint
├── spacetimedb/
│   └── src/
│       └── index.ts                   # schema, reducers, lifecycle hooks
├── test/
│   └── chat-utils.test.ts
├── types/
│   └── chat-ui.ts
├── utils/
│   ├── chat.ts
│   └── stream-video.ts
├── app.vue
├── nuxt.config.ts
├── package.json
├── spacetime.json
├── .env.example
├── .env.local                         # local-only, ignored
├── AGENTS.md                          # global repo rules
└── AGENT.md                           # this file
```

## Backend Notes

- SpacetimeDB backend lives in `spacetimedb/src/index.ts`.
- Reducers do not return data. The client reads state from subscribed tables.
- Current tables are:
  - `chat_account`
  - `chat_credential`
  - `chat_session`
  - `presence`
  - `message`
  - `typing_state`
- Current reducers are:
  - `bootstrap_chat`
  - `login_with_pin`
  - `logout`
  - `send_message`
  - `set_typing`
  - `clear_typing`
- Stream call lifecycle is not stored in SpacetimeDB anymore.

## Frontend Notes

- `components/AppContent.vue` owns subscriptions, reducers, notifications, and top-level flow control.
- UI is intentionally raw/simple. Do not introduce a full design system unless explicitly requested.
- The app flow is:
  1. bootstrap screen if there are zero accounts
  2. login screen if accounts exist but no active session for the current identity
  3. chat room screen after login
- Stream Video state is managed in `composables/useStreamVideo.ts`.
- GIF search is managed in `composables/useGiphy.ts`.
- Browser notifications are managed in `composables/useNotifications.ts`.

## Environment Variables

Client/public:
- `VITE_SPACETIMEDB_HOST`
- `VITE_SPACETIMEDB_DB_NAME`
- `VITE_GIPHY_API_KEY`
- `VITE_STREAM_API_KEY`

Server/private:
- `STREAM_API_KEY`
- `STREAM_API_SECRET`
- `STREAM_CALL_TYPE`
- `STREAM_TOKEN_TTL_SECONDS`

## Agent Rules

- Do not edit `module_bindings/` by hand. Regenerate them with `spacetime generate`.
- Do not commit `.env.local`.
- Do not commit `.nuxt/` or other generated Nuxt build output.
- Follow `AGENTS.md` for SpacetimeDB-specific rules.
- Keep reducers deterministic.
- Use the existing raw UI split unless the task explicitly asks for a redesign.

## Useful Commands

```bash
spacetime start
spacetime publish your-love-chat --clear-database -y --module-path spacetimedb
spacetime generate --lang typescript --out-dir module_bindings --module-path spacetimedb
bun run lint
bun run type-check
bun run test run
```
