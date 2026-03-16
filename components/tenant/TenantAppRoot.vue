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
import { computed, onBeforeUnmount, onMounted } from 'vue';
import { Identity } from 'spacetimedb';
import { SpacetimeDBProvider } from 'spacetimedb/vue';
import { DbConnection, type ErrorContext } from '../../module_bindings';
import type { AppContextPayload } from '../../types/control-plane';
import AppContentLegacy from '../AppContentLegacy.vue';

const props = defineProps<{
  appContext: Extract<AppContextPayload, { mode: 'tenant' }>;
}>();

const runtimeConfig = useRuntimeConfig();
const rawHost = runtimeConfig.public.spacetimeHost ?? 'https://maincloud.spacetimedb.com';
const spacetimeHost = rawHost.replace(/^wss:\/\//, 'https://').replace(/^ws:\/\//, 'http://');
const databaseName = computed(() => props.appContext.tenant.databaseName);

const onConnect = (_conn: DbConnection, _identity: Identity, token: string) => {
  $fetch('/api/auth/chat-session', {
    method: 'POST',
    body: {
      token,
      databaseName: databaseName.value,
    },
  }).catch((err) => {
    console.error('Failed to persist chat session to cookie:', err);
  });
};

let disconnected = false;

const onDisconnect = (...args: unknown[]) => {
  console.log('Disconnected from SpacetimeDB', ...args);
  disconnected = true;
};

const onConnectError = (_ctx: ErrorContext, err: unknown) => {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null && 'type' in err
        ? `event:${String((err as { type?: unknown }).type ?? 'unknown')}`
        : String(err);
  console.log('Error connecting to SpacetimeDB:', message, err);
};

const initialToken = computed(() => props.appContext.spacetimeToken ?? null);

const connectionBuilder =
  import.meta.client
    ? DbConnection.builder()
        .withUri(spacetimeHost)
        .withDatabaseName(databaseName.value)
        .withToken(initialToken.value || undefined)
        .onConnect(onConnect)
        .onDisconnect(onDisconnect)
        .onConnectError(onConnectError)
    : undefined;

const reconnect = () => {
  if (disconnected) {
    window.location.reload();
  }
};

const handleVisibilityChange = () => {
  if (!document.hidden) {
    reconnect();
  }
};

onMounted(() => {
  if (!import.meta.client) {
    return;
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('online', reconnect);
});

onBeforeUnmount(() => {
  if (!import.meta.client) {
    return;
  }

  document.removeEventListener('visibilitychange', handleVisibilityChange);
  window.removeEventListener('online', reconnect);
});
</script>
