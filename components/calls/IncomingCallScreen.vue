<template>
  <div
    class="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-sm"
  >
    <div
      class="w-full max-w-sm rounded-3xl border border-white/20 bg-white/95 p-6 text-center shadow-2xl"
    >
      <img
        :src="partnerAvatar"
        :alt="partnerName"
        class="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-purple-100"
      />
      <p class="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-500">
        Incoming {{ mode }} call
      </p>
      <h2 class="mt-1 text-xl font-bold text-slate-900">{{ partnerName }}</h2>

      <p
        v-if="lastError"
        class="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
      >
        {{ lastError }}
      </p>

      <p v-if="isActionLocked" class="mt-3 text-xs font-medium text-slate-500">
        {{ pendingOperationLabel }}
      </p>

      <div class="mt-6 flex items-center justify-center gap-4">
        <button
          class="h-12 w-12 rounded-full bg-red-500 text-white shadow-md transition-colors hover:bg-red-600"
          :disabled="isActionLocked"
          @click="emit('decline')"
        >
          <PhoneOff class="mx-auto h-5 w-5" />
        </button>
        <button
          class="h-12 w-12 rounded-full bg-emerald-500 text-white shadow-md transition-colors hover:bg-emerald-600"
          :disabled="isActionLocked"
          @click="emit('accept')"
        >
          <Phone class="mx-auto h-5 w-5" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Phone, PhoneOff } from 'lucide-vue-next';

defineProps<{
  partnerName: string;
  partnerAvatar: string;
  mode: 'voice' | 'video';
  isActionLocked: boolean;
  pendingOperationLabel: string;
  lastError: string;
}>();

const emit = defineEmits<{
  accept: [];
  decline: [];
}>();
</script>
