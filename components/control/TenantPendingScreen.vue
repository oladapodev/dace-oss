<template>
  <div class="grid min-h-screen place-items-center bg-slate-950 px-6 py-10 text-white">
    <div class="w-full max-w-xl rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur">
      <p class="text-xs font-semibold uppercase tracking-[0.24em] text-rose-300">Tenant Status</p>
      <h1 class="mt-4 text-3xl font-semibold">
        {{ title }}
      </h1>
      <p class="mt-4 text-sm leading-7 text-slate-300">
        {{ description }}
      </p>
      <div class="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
        <p>
          <span class="font-semibold text-white">Subdomain:</span> {{ details.subdomain }}.dace.lol
        </p>
        <p class="mt-2">
          <span class="font-semibold text-white">Status:</span> {{ details.status }}
        </p>
        <p v-if="details.provisioningError" class="mt-3 text-rose-300">
          {{ details.provisioningError }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { TenantRecord } from '../../types/control-plane';

const props = defineProps<{
  details: TenantRecord;
}>();

const title = computed(() =>
  props.details.status === 'failed'
    ? 'This DACE setup needs attention.'
    : 'Your DACE is provisioning.'
);
const description = computed(() =>
  props.details.status === 'failed'
    ? 'The tenant was created but the setup did not finish cleanly. Return to the control plane on dace.lol to retry after fixing the issue.'
    : 'The control plane has created this tenant, but it is not active yet. The app stays locked until provisioning and bootstrap finish so nobody else can claim it first.'
);
</script>
