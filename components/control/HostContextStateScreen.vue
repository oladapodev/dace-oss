<template>
  <div
    class="grid min-h-screen place-items-center bg-[radial-gradient(circle_at_top,rgba(244,114,182,0.18),transparent_35%),linear-gradient(180deg,#fffafc_0%,#fffdf9_45%,#fff_100%)] px-6 py-10"
  >
    <div
      class="w-full max-w-lg rounded-[32px] border border-white/70 bg-white/90 p-8 text-center shadow-[0_30px_80px_rgba(15,23,42,0.08)] backdrop-blur"
    >
      <p class="text-xs font-semibold uppercase tracking-[0.28em] text-rose-400">{{ eyebrow }}</p>
      <h1 class="mt-4 text-3xl font-semibold tracking-tight text-slate-950">{{ title }}</h1>
      <p class="mt-4 text-sm leading-7 text-slate-600">{{ message }}</p>

      <button
        v-if="actionLabel"
        type="button"
        class="mt-8 inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        @click="$emit('action')"
      >
        {{ actionLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  message: string;
  actionLabel?: string;
}>();

defineEmits<{
  action: [];
}>();
</script>
