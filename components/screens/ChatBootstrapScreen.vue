<template>
  <section
    class="h-full overflow-y-auto bg-gradient-to-b from-rose-50 via-white to-purple-50 px-4 pb-8 font-['Rethink_Sans']"
  >
    <div class="mx-auto max-w-md pt-4">
      <div class="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl backdrop-blur">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-purple-500">Love Chat</p>
        <h2 class="mt-2 text-2xl font-bold text-slate-900">Set Up Your Two-Person Space</h2>
        <p class="mt-2 text-sm text-slate-600">
          Create exactly two private slots, each with a secure 4-digit PIN.
        </p>

        <div class="mt-5 space-y-4">
          <div class="rounded-2xl border border-purple-100 bg-purple-50/40 p-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-purple-600">Person 1</p>
            <label class="mt-2 block text-xs font-medium text-slate-500">Name</label>
            <input
              id="bootstrap-first-name"
              :value="firstName"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-purple-300 focus:ring"
              placeholder="e.g. Alex"
              @input="emit('update:firstName', targetValue($event))"
            />
            <label class="mt-3 block text-xs font-medium text-slate-500">4-digit PIN</label>
            <input
              id="bootstrap-first-pin"
              :value="firstPin"
              inputmode="numeric"
              maxlength="4"
              type="password"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm tracking-[0.25em] outline-none ring-purple-300 focus:ring"
              placeholder="0000"
              @input="emit('update:firstPin', targetValue($event))"
            />
          </div>

          <div class="rounded-2xl border border-pink-100 bg-pink-50/40 p-3">
            <p class="text-xs font-semibold uppercase tracking-wide text-pink-600">Person 2</p>
            <label class="mt-2 block text-xs font-medium text-slate-500">Name</label>
            <input
              id="bootstrap-second-name"
              :value="secondName"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-pink-300 focus:ring"
              placeholder="e.g. Sam"
              @input="emit('update:secondName', targetValue($event))"
            />
            <label class="mt-3 block text-xs font-medium text-slate-500">4-digit PIN</label>
            <input
              id="bootstrap-second-pin"
              :value="secondPin"
              inputmode="numeric"
              maxlength="4"
              type="password"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm tracking-[0.25em] outline-none ring-pink-300 focus:ring"
              placeholder="0000"
              @input="emit('update:secondPin', targetValue($event))"
            />
          </div>
        </div>

        <button
          class="mt-5 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200 transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          :disabled="pending"
          @click="emit('submit')"
        >
          {{ pending ? 'Setting up...' : 'Create Two-Person Chat' }}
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
defineProps<{
  error: string;
  firstName: string;
  firstPin: string;
  pending: boolean;
  secondName: string;
  secondPin: string;
}>();

const emit = defineEmits<{
  submit: [];
  'update:firstName': [value: string];
  'update:firstPin': [value: string];
  'update:secondName': [value: string];
  'update:secondPin': [value: string];
}>();

function targetValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}
</script>
