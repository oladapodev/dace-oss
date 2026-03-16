<template>
  <HostContextStateScreen
    v-if="pending"
    eyebrow="Loading"
    title="Opening DACE..."
    message="Checking whether this host should open the control plane or a tenant app."
  />
  <HostContextStateScreen
    v-else-if="error"
    eyebrow="Host Check Failed"
    title="We could not load this DACE host."
    :message="errorMessage"
    action-label="Try again"
    @action="refresh"
  />
  <ControlPlaneDashboard v-else-if="appContext?.mode === 'control'" />
  <TenantPendingScreen
    v-else-if="appContext?.mode === 'tenant' && appContext.tenant.status !== 'active'"
    :details="appContext.tenant"
  />
  <UnknownTenantScreen v-else-if="appContext?.mode === 'unknown'" :host="appContext.host" />
  <TenantAppRoot v-else-if="activeTenantContext" :app-context="activeTenantContext" />
  <HostContextStateScreen
    v-else
    eyebrow="Unexpected State"
    title="This host is not ready yet."
    message="DACE did not receive a valid control-plane or tenant context for this hostname."
    action-label="Retry host check"
    @action="refresh"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { AppContextPayload } from './types/control-plane';
import ControlPlaneDashboard from './components/control/ControlPlaneDashboard.vue';
import HostContextStateScreen from './components/control/HostContextStateScreen.vue';
import TenantPendingScreen from './components/control/TenantPendingScreen.vue';
import UnknownTenantScreen from './components/control/UnknownTenantScreen.vue';
import TenantAppRoot from './components/tenant/TenantAppRoot.vue';

const {
  data: appContext,
  pending,
  error,
  refresh,
} = await useFetch<AppContextPayload>('/api/app-context');

const activeTenantContext = computed(() =>
  appContext.value?.mode === 'tenant' && appContext.value.tenant.status === 'active'
    ? appContext.value
    : null
);

const errorMessage = computed(() => {
  if (!error.value) {
    return 'Host context is temporarily unavailable.';
  }

  const message =
    typeof error.value === 'object' &&
    error.value !== null &&
    'statusMessage' in error.value &&
    typeof error.value.statusMessage === 'string'
      ? error.value.statusMessage
      : error.value instanceof Error
        ? error.value.message
        : 'Host context is temporarily unavailable.';

  return `${message} Retry once, and if it keeps happening, the deployed worker may still be serving an older build.`;
});
</script>
