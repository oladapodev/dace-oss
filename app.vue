<template>
  <ControlPlaneDashboard v-if="appContext?.mode === 'control'" />
  <TenantPendingScreen
    v-else-if="appContext?.mode === 'tenant' && appContext.tenant.status !== 'active'"
    :details="appContext.tenant"
  />
  <UnknownTenantScreen v-else-if="appContext?.mode === 'unknown'" :host="appContext.host" />
  <ClientOnly v-else>
    <SpacetimeDBProvider v-if="connectionBuilder" :connection-builder="connectionBuilder">
      <AppContentLegacy />
    </SpacetimeDBProvider>
    <template #fallback>
      <div>Starting DACE...</div>
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Identity } from 'spacetimedb';
import { SpacetimeDBProvider } from 'spacetimedb/vue';
import { DbConnection, type ErrorContext } from './module_bindings';
import type { AppContextPayload } from './types/control-plane';
import ControlPlaneDashboard from './components/control/ControlPlaneDashboard.vue';
import TenantPendingScreen from './components/control/TenantPendingScreen.vue';
import UnknownTenantScreen from './components/control/UnknownTenantScreen.vue';
import AppContentLegacy from './components/AppContentLegacy.vue';

const { data: appContext } = await useFetch<AppContextPayload>('/api/app-context');

const runtimeConfig = useRuntimeConfig();
const rawHost = runtimeConfig.public.spacetimeHost ?? 'https://maincloud.spacetimedb.com';
const spacetimeHost = rawHost.replace(/^wss:\/\//, 'https://').replace(/^ws:\/\//, 'http://');
const activeTenant = computed(() =>
  appContext.value?.mode === 'tenant' && appContext.value.tenant.status === 'active'
    ? appContext.value.tenant
    : null
);
const databaseName = computed(
  () => activeTenant.value?.databaseName ?? runtimeConfig.public.defaultSpacetimeDbName ?? 'dace'
);
const onConnect = (_conn: DbConnection, _identity: Identity, token: string) => {
  // Persist to secure HTTP-only cookie via server route.
  if (activeTenant.value) {
    $fetch('/api/auth/chat-session', {
      method: 'POST',
      body: {
        token,
        databaseName: databaseName.value,
      },
    }).catch((err) => {
      console.error('Failed to persist chat session to cookie:', err);
    });
  }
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

// Use token from app-context (secure cookie source).
const initialToken = computed(() => {
  if (appContext.value?.mode === 'tenant') {
    return appContext.value.spacetimeToken ?? null;
  }
  return null;
});

const connectionBuilder =
  import.meta.client && activeTenant.value
    ? DbConnection.builder()
        .withUri(spacetimeHost)
        .withDatabaseName(databaseName.value)
        .withToken(initialToken.value || undefined)
        .onConnect(onConnect)
        .onDisconnect(onDisconnect)
        .onConnectError(onConnectError)
    : undefined;

if (import.meta.client) {
  const reconnect = () => {
    if (disconnected) {
      window.location.reload();
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      reconnect();
    }
  });
  window.addEventListener('online', reconnect);
}
</script>
