<template>
  <div
    class="relative mx-auto flex h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-gradient-to-b from-white via-[var(--purple-50)]/80 to-white font-['Rethink_Sans'] shadow-none md:max-w-md md:shadow-2xl"
  >
    <div
      class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--purple-300)]/30 blur-2xl"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[var(--purple-400)]/25 blur-2xl"
    ></div>

    <!-- Top App Bar -->
    <header class="z-10 flex shrink-0 items-center justify-center bg-white/75 p-5 backdrop-blur-sm">
      <div class="text-center">
        <p class="mb-5 text-sm font-semibold uppercase tracking-[0.32em] text-[var(--purple-600)]">
          The
        </p>
        <div class="flex gap-1">
          <button
            v-for="(letter, index) in 'DACE'"
            :key="index"
            class="w-10 h-10 flex items-center justify-center bg-[var(--purple-600)] text-white text-xl font-['Rethink_Sans'] font-black rounded-lg shadow-md hover:bg-[var(--purple-700)] transition-all duration-300 animate-bounce"
            :style="{ animationDelay: `${index * 0.2}s` }"
          >
            {{ letter }}
          </button>
        </div>
      </div>
    </header>

    <!-- Romantic Carousel Section -->
    <div class="relative z-10 min-h-0 flex-1 px-5 pb-4">
      <div class="hide-scrollbar flex h-full snap-x snap-mandatory gap-3 overflow-x-auto">
        <article
          v-for="item in carouselItems"
          :key="item.title"
          class="group relative h-full min-w-[80%] snap-center overflow-hidden rounded-[1.7rem] border border-[var(--purple-200)] bg-white shadow-lg"
        >
          <div
            class="absolute inset-0 z-10 bg-gradient-to-t from-[var(--purple-900)]/75 via-black/15 to-transparent"
          ></div>
          <img
            :src="item.image"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            :alt="item.title"
            @error="onCarouselImageError"
          />
          <div class="absolute bottom-4 left-4 z-20">
            <p class="text-sm font-bold tracking-wide text-white">{{ item.title }}</p>
            <p class="text-xs font-medium text-[var(--purple-100)]">{{ item.subtitle }}</p>
          </div>
        </article>
      </div>
    </div>

    <!-- Login PIN Section with Numpad -->
    <div
      class="relative z-20 flex shrink-0 flex-col items-center rounded-t-[2.2rem] border-t border-[var(--purple-50)] bg-white px-6 pb-6 pt-5 shadow-[0_-15px_40px_-15px_rgba(147,51,234,0.15)]"
    >
      <!-- PIN Indicators -->
      <div class="flex justify-center gap-5 mb-6">
        <div
          v-for="i in 4"
          :key="i"
          class="w-3.5 h-3.5 rounded-full transition-all duration-300 border-2"
          :class="{
            'bg-[var(--purple-600)] border-[var(--purple-600)] shadow-[0_0_12px_rgba(147,51,234,0.5)] scale-110':
              pin.length >= i,
            'bg-transparent border-[var(--purple-200)]': pin.length < i,
          }"
        ></div>
      </div>

      <!-- Modern Numpad -->
      <div class="mb-2 grid w-full max-w-[260px] grid-cols-3 gap-x-6 gap-y-3">
        <button
          v-for="num in numbers"
          :key="num"
          class="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[var(--purple-50)] text-xl font-bold text-[var(--purple-700)] hover:bg-[var(--purple-600)] hover:text-white hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all duration-200"
          @click="addNumber(num)"
        >
          {{ num }}
        </button>

        <button
          class="mx-auto flex h-14 min-w-[4rem] items-center justify-center rounded-full px-3 text-[10px] font-['Rethink_Sans'] font-bold uppercase tracking-wider text-red-400 transition-all duration-200 hover:bg-red-50 hover:text-red-500 active:scale-95"
          @click="clearPin"
        >
          Clear
        </button>

        <button
          class="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[var(--purple-50)] text-xl font-bold text-[var(--purple-700)] hover:bg-[var(--purple-600)] hover:text-white hover:shadow-lg hover:-translate-y-1 active:scale-95 transition-all duration-200"
          @click="addNumber(0)"
        >
          0
        </button>

        <button
          class="mx-auto flex h-14 min-w-[4rem] items-center justify-center rounded-full bg-[var(--purple-600)] px-3 text-[10px] font-['Rethink_Sans'] font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[var(--purple-700)] active:scale-95 disabled:opacity-45"
          :disabled="pin.length < 4"
          @click="handleLogin"
        >
          Enter
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import Image2 from '../assets/img/Image2.webp';
import Image3 from '../assets/img/Image3.webp';
import Image4 from '../assets/img/Image4.webp';
import Image5 from '../assets/img/Image5.webp';
import Image6 from '../assets/img/Image6.webp';
import Image7 from '../assets/img/Image7.webp';
import { reducers } from '../module_bindings';
import { useReducer } from 'spacetimedb/vue';
import { useAppHaptics } from '../composables/useAppHaptics';

const emit = defineEmits<{
  'login-success': [];
}>();

const haptics = useAppHaptics();

const carouselItems = [
  { image: Image2, title: 'Shared Journeys', subtitle: 'Step by step, together' },
  { image: Image3, title: 'Sweet Promises', subtitle: 'Words wrapped in care' },
  { image: Image4, title: 'Quiet Comfort', subtitle: 'Peace in each other' },
  { image: Image5, title: 'Golden Memories', subtitle: 'Captured forever' },
  { image: Image6, title: 'Endless Laughter', subtitle: 'Smiles that stay' },
  { image: Image7, title: 'Always Us', subtitle: 'Two hearts, one rhythm' },
];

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

const pin = ref<number[]>([]);
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Create reducer function
const loginReducer = useReducer(reducers.loginWithPin);

const addNumber = (num: number) => {
  if (pin.value.length < 4) {
    pin.value.push(num);
    haptics.selection();
  }
};

const clearPin = () => {
  pin.value = [];
  haptics.nudge();
};

const handleLogin = async () => {
  const pinString = pin.value.join('');
  console.log('Attempting login with PIN:', pinString);
  haptics.medium();

  try {
    await loginReducer({ pin: pinString });
    console.log('Login successful');
    haptics.success();
    emit('login-success');
  } catch (error) {
    console.error('Login failed:', error);
    haptics.error();
    // You could add error handling here, like showing a message to the user
    alert('Login failed. Please check your PIN.');
  }
};
</script>
