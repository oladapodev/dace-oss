<template>
  <div
    class="relative mx-auto flex h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-white font-['Rethink_Sans'] shadow-none md:max-w-md md:shadow-2xl"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-rose-50 via-white to-purple-50"
    ></div>

    <header class="relative z-10 flex items-center justify-center px-5 pb-4 pt-6">
      <div class="text-center">
        <p class="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-[var(--purple-600)]">
          The
        </p>
        <div class="flex gap-1.5">
          <span
            v-for="(letter, index) in 'DACE'"
            :key="index"
            class="inline-flex h-10 w-10 animate-bounce items-center justify-center rounded-lg bg-[var(--purple-600)] text-xl font-['Rethink_Sans'] font-black text-white shadow-md"
            :style="{ animationDelay: `${index * 0.14}s` }"
          >
            {{ letter }}
          </span>
        </div>
      </div>
    </header>

    <main class="relative z-10 min-h-0 flex-1 px-5 pb-4">
      <div
        class="relative h-full overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl"
      >
        <div class="flex h-full transition-transform duration-300" :style="trackStyle">
          <article
            v-for="(item, index) in carouselItems"
            :key="item.id"
            class="relative h-full w-full shrink-0"
          >
            <img
              :src="item.image"
              :alt="`Carousel image ${index + 1}`"
              class="h-full w-full object-cover"
              @error="onCarouselImageError"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent"
            ></div>
          </article>
        </div>
      </div>
    </main>

    <footer class="relative z-10 px-5 pb-7">
      <div class="mb-4 flex items-center justify-center gap-2">
        <span
          v-for="(_, index) in carouselItems"
          :key="index"
          class="h-2.5 w-2.5 rounded-full transition-all"
          :class="index === activeIndex ? 'w-6 bg-[var(--purple-600)]' : 'bg-[var(--purple-200)]'"
        ></span>
      </div>

      <button
        class="w-full rounded-2xl bg-gradient-to-r from-[var(--purple-600)] to-[var(--purple-500)] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-purple-200"
        @click="emit('continue')"
      >
        Chat with your partner
      </button>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

import Image2 from '../assets/img/Image2.webp';
import Image3 from '../assets/img/Image3.webp';
import Image4 from '../assets/img/Image4.webp';
import Image5 from '../assets/img/Image5.webp';
import Image6 from '../assets/img/Image6.webp';
import Image7 from '../assets/img/Image7.webp';

const emit = defineEmits<{
  continue: [];
}>();

const carouselItems = ref([
  { id: 'image-2', image: Image2 },
  { id: 'image-3', image: Image3 },
  { id: 'image-4', image: Image4 },
  { id: 'image-5', image: Image5 },
  { id: 'image-6', image: Image6 },
  { id: 'image-7', image: Image7 },
]);
const activeIndex = ref(0);
const AUTO_SLIDE_INTERVAL_MS = 3000;
let autoSlideTimer: ReturnType<typeof setInterval> | null = null;

const fallbackCarouselImage = Image3;

const onCarouselImageError = (event: Event) => {
  const element = event.target;
  if (!(element instanceof HTMLImageElement)) {
    return;
  }

  if (element.dataset.fallbackApplied === '1') {
    return;
  }

  element.dataset.fallbackApplied = '1';
  element.src = fallbackCarouselImage;
};

const trackStyle = computed(() => ({
  transform: `translateX(-${activeIndex.value * 100}%)`,
}));

onMounted(() => {
  autoSlideTimer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % carouselItems.value.length;
  }, AUTO_SLIDE_INTERVAL_MS);
});

onBeforeUnmount(() => {
  if (autoSlideTimer !== null) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
});
</script>
