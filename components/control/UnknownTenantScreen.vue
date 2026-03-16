<template>
  <div class="grid min-h-screen place-items-center bg-slate-100 px-6 py-10 text-slate-900">
    <div
      class="w-full max-w-lg rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
    >
      <p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Unknown Space</p>
      <h1 class="mt-4 text-3xl font-semibold">This DACE subdomain is not ready.</h1>
      <p class="mt-4 text-sm leading-7 text-slate-600">
        We could not find an active tenant for
        <span class="font-semibold text-slate-900">{{ host }}</span
        >. Go back to <span class="font-semibold text-slate-900">dace.lol</span> to create or manage
        your space.
      </p>
      <a
        href="https://dace.lol"
        class="mt-8 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Open Control Plane
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  host: string;
}>();
</script>
