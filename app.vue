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
const tokenKey = computed(() => `${spacetimeHost}/${databaseName.value}/auth_token`);

const onConnect = (_conn: DbConnection, identity: Identity, token: string) => {
  localStorage.setItem(tokenKey.value, token);
  console.log('Connected to SpacetimeDB with identity:', identity.toHexString());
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

  localStorage.removeItem(tokenKey.value);
};

const connectionBuilder =
  import.meta.client && activeTenant.value
    ? DbConnection.builder()
        .withUri(spacetimeHost)
        .withDatabaseName(databaseName.value)
        .withToken(localStorage.getItem(tokenKey.value) || undefined)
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
