<template>
  <div
    class="relative mx-auto flex h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-white font-['Rethink_Sans'] text-[var(--purple-700)] shadow-none md:max-w-md md:shadow-2xl"
  >
    <div class="absolute inset-0 bg-gradient-to-b from-white via-[var(--purple-50)] to-white"></div>
    <div
      class="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--purple-300)]/55 blur-2xl"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[var(--purple-400)]/45 blur-2xl"
    ></div>
    <div
      class="pointer-events-none absolute -right-12 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-[var(--purple-500)]/25 blur-xl"
    ></div>

    <main
      class="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center"
    >
      <p class="text-lg font-semibold uppercase tracking-[0.35em] text-[var(--purple-600)]">The</p>
      <div class="mt-5 flex justify-center gap-1.5">
        <span
          v-for="(letter, index) in 'DACE'"
          :key="index"
          class="inline-flex h-11 w-11 animate-bounce items-center justify-center rounded-lg bg-[var(--purple-600)] text-xl font-['Rethink_Sans'] font-black text-white shadow-lg"
          :style="{ animationDelay: `${index * 0.15}s` }"
        >
          {{ letter }}
        </span>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';

const emit = defineEmits<{
  continue: [];
}>();

let timerId: ReturnType<typeof setTimeout> | null = null;

onMounted(() => {
  timerId = setTimeout(() => {
    emit('continue');
  }, 5000);
});

onBeforeUnmount(() => {
  if (timerId !== null) {
    clearTimeout(timerId);
    timerId = null;
  }
});
</script>
