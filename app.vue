<template>
  <ClientOnly>
    <SpacetimeDBProvider v-if="connectionBuilder" :connection-builder="connectionBuilder">
      <AppContentLegacy />
    </SpacetimeDBProvider>
    <template #fallback>
      <div>Starting DACE...</div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { Identity } from 'spacetimedb';
import { SpacetimeDBProvider } from 'spacetimedb/vue';
import { DbConnection, type ErrorContext } from './module_bindings';

const runtimeConfig = useRuntimeConfig();
const RAW_HOST = runtimeConfig.public.spacetimeHost ?? 'https://maincloud.spacetimedb.com';
const HOST = RAW_HOST.replace(/^wss:\/\//, 'https://').replace(/^ws:\/\//, 'http://');
const DB_NAME = runtimeConfig.public.spacetimeDbName ?? 'dace';
const TOKEN_KEY = `${HOST}/${DB_NAME}/auth_token`;

const onConnect = (_conn: DbConnection, identity: Identity, token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
  console.log('Connected to SpacetimeDB with identity:', identity.toHexString());
};

let _disconnected = false;

const onDisconnect = (...args: unknown[]) => {
  console.log('Disconnected from SpacetimeDB', ...args);
  _disconnected = true;
};

const onConnectError = (_ctx: ErrorContext, err: unknown) => {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null && 'type' in err
        ? `event:${String((err as { type?: unknown }).type ?? 'unknown')}`
        : String(err);
  console.log('Error connecting to SpacetimeDB:', message, err);

  // Stale/invalid tokens can trigger immediate disconnects.
  localStorage.removeItem(TOKEN_KEY);
};

const connectionBuilder = import.meta.client
  ? DbConnection.builder()
      .withUri(HOST)
      .withDatabaseName(DB_NAME)
      .withToken(localStorage.getItem(TOKEN_KEY) || undefined)
      .onConnect(onConnect)
      .onDisconnect(onDisconnect)
      .onConnectError(onConnectError)
  : undefined;

if (import.meta.client) {
  const reconnect = () => {
    if (_disconnected) window.location.reload();
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) reconnect();
  });
  window.addEventListener('online', reconnect);
}
</script>
