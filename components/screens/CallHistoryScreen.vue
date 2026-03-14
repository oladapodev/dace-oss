<template>
  <div class="absolute inset-0 z-20 flex flex-col bg-white font-['Rethink_Sans']">
    <div class="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
      <button
        class="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
        @click="emit('close')"
      >
        <ArrowLeft class="h-4 w-4" />
        Back
      </button>
      <h3 class="text-sm font-semibold uppercase tracking-[0.14em] text-slate-700">Call History</h3>
      <div class="w-14" />
    </div>

    <div class="flex-1 overflow-y-auto px-4 pb-4 pt-3">
      <div v-if="callHistory.length === 0" class="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
        No calls yet.
      </div>

      <div v-else class="space-y-2">
        <button
          v-for="item in callHistory"
          :key="item.id"
          type="button"
          class="flex w-full items-start gap-3 rounded-2xl border bg-white px-3 py-3 text-left transition hover:border-purple-300 hover:bg-purple-50/30"
          :class="statusCardClass(item.status)"
        >
          <div
            class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
            :class="statusIconContainerClass(item.status)"
          >
            <PhoneMissed
              v-if="item.status === 'missed'"
              class="h-4 w-4"
              :class="statusIconClass(item.status)"
            />
            <PhoneOff
              v-else-if="item.status === 'canceled' || item.status === 'declined'"
              class="h-4 w-4"
              :class="statusIconClass(item.status)"
            />
            <PhoneCall
              v-else-if="item.status === 'completed'"
              class="h-4 w-4"
              :class="statusIconClass(item.status)"
            />
            <Phone
              v-else
              class="h-4 w-4"
              :class="statusIconClass(item.status)"
            />
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <p class="truncate text-sm font-semibold text-slate-800">{{ item.label }}</p>
              <span
                class="inline-flex shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]"
                :class="statusBadgeClass(item.status)"
              >
                {{ statusLabel(item.status) }}
              </span>
            </div>
            <p class="mt-0.5 text-xs text-slate-500">{{ item.when }}</p>
            <p class="mt-1 text-xs text-slate-600">{{ item.detail }}</p>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft, Phone, PhoneCall, PhoneMissed, PhoneOff } from 'lucide-vue-next';

type CallStatus = 'active' | 'completed' | 'missed' | 'declined' | 'canceled';

const statusLabel = (status?: CallStatus): string => {
  if (status === 'missed') return 'Missed';
  if (status === 'completed') return 'Completed';
  if (status === 'declined') return 'Declined';
  if (status === 'canceled') return 'Canceled';
  if (status === 'active') return 'Live';
  return 'Call';
};

const statusBadgeClass = (status?: CallStatus): string => {
  if (status === 'missed') return 'bg-red-100 text-red-700';
  if (status === 'completed') return 'bg-emerald-100 text-emerald-700';
  if (status === 'declined' || status === 'canceled') return 'bg-rose-100 text-rose-700';
  if (status === 'active') return 'bg-sky-100 text-sky-700';
  return 'bg-slate-100 text-slate-600';
};

const statusIconContainerClass = (status?: CallStatus): string => {
  if (status === 'missed') return 'bg-red-100';
  if (status === 'completed') return 'bg-emerald-100';
  if (status === 'declined' || status === 'canceled') return 'bg-rose-100';
  if (status === 'active') return 'bg-sky-100';
  return 'bg-purple-100';
};

const statusIconClass = (status?: CallStatus): string => {
  if (status === 'missed') return 'text-red-700';
  if (status === 'completed') return 'text-emerald-700';
  if (status === 'declined' || status === 'canceled') return 'text-rose-700';
  if (status === 'active') return 'text-sky-700';
  return 'text-purple-700';
};

const statusCardClass = (status?: CallStatus): string => {
  if (status === 'missed') return 'border-red-200/70';
  if (status === 'completed') return 'border-emerald-200/70';
  if (status === 'declined' || status === 'canceled') return 'border-rose-200/70';
  if (status === 'active') return 'border-sky-200/70';
  return 'border-slate-200';
};

defineProps<{
  callHistory: Array<{
    id: string;
    label: string;
    when: string;
    detail: string;
    status?: CallStatus;
  }>;
}>();

const emit = defineEmits<{
  close: [];
}>();
</script>
