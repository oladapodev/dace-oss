<template>
  <section
    class="h-full overflow-y-auto bg-gradient-to-b from-slate-50 via-white to-purple-50 px-4 pb-8 font-['Rethink_Sans']"
  >
    <div class="mx-auto max-w-md pt-4">
      <div class="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-purple-500">Love Chat</p>
        <h2 class="mt-2 text-2xl font-bold text-slate-900">Welcome Back</h2>
        <p class="mt-1 text-sm text-slate-600">Enter your private 4-digit PIN.</p>

        <div class="mt-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3">
          <p class="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Available Accounts
          </p>
          <div class="mt-2 space-y-2">
            <div
              v-for="account in accounts"
              :key="account.slot"
              class="flex items-center justify-between rounded-xl border border-white bg-white px-3 py-2 text-sm"
            >
              <span class="font-semibold text-slate-700">{{ account.name }}</span>
              <span class="text-xs text-slate-400">Slot {{ account.slot }}</span>
            </div>
          </div>
          <p v-if="preferredSlot" class="mt-2 text-xs text-slate-500">
            Last used slot: {{ preferredSlot }}
          </p>
        </div>

        <div class="mt-4 flex items-center justify-center gap-3">
          <span
            v-for="index in 4"
            :key="index"
            class="h-3 w-3 rounded-full border transition"
            :class="
              pin.length >= index
                ? 'border-purple-500 bg-purple-500'
                : 'border-slate-300 bg-transparent'
            "
          ></span>
        </div>

        <input
          id="login-pin"
          :value="pin"
          inputmode="numeric"
          maxlength="4"
          type="password"
          class="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-lg tracking-[0.35em] outline-none ring-purple-300 focus:ring"
          placeholder="0000"
          @input="emit('update:pin', targetValue($event))"
          @keyup.enter="emit('submit')"
        />

        <button
          class="mt-4 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-purple-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="pending"
          @click="emit('submit')"
        >
          {{ pending ? 'Logging in...' : 'Login With PIN' }}
        </button>

        <p
          v-if="error"
          class="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
        >
          {{ error }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ChatAccountView } from '../../types/chat-ui';

defineProps<{
  accounts: ChatAccountView[];
  error: string;
  pending: boolean;
  pin: string;
  preferredSlot: number | null;
}>();

const emit = defineEmits<{
  submit: [];
  'update:pin': [value: string];
}>();

function targetValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}
</script>
