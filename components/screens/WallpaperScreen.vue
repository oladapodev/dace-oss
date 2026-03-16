<template>
  <div class="absolute inset-0 z-20 flex flex-col bg-white font-['Rethink_Sans']">
    <div
      class="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur"
    >
      <button
        class="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-slate-600 hover:bg-slate-100"
        @click="emit('close')"
      >
        <ArrowLeft class="h-4 w-4" />
        Back
      </button>
      <h3 class="text-sm font-semibold uppercase tracking-[0.14em] text-slate-700">Wallpaper</h3>
      <div class="w-14" />
    </div>

    <div class="flex-1 space-y-4 overflow-y-auto px-4 pb-4 pt-3">
      <section class="rounded-2xl border border-purple-100 bg-purple-50/70 p-3">
        <p class="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-purple-700">
          Live Preview
        </p>
        <div class="relative h-36 overflow-hidden rounded-2xl border border-white/80 bg-white">
          <img
            :src="activeWallpaper.thumbnail"
            :alt="activeWallpaper.name"
            class="h-full w-full object-cover"
            :style="previewImageStyle"
          />
          <div class="absolute inset-0 bg-white" :style="previewOverlayStyle" />
          <div
            class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-3 py-2"
          >
            <p class="text-xs font-semibold text-white">{{ activeWallpaper.name }}</p>
            <p class="text-[11px] text-white/85">Contrast {{ activeContrast }}%</p>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="wallpaper in wallpapers"
          :key="wallpaper.id"
          type="button"
          class="group overflow-hidden rounded-2xl border bg-white text-left transition"
          :class="
            activeWallpaperId === wallpaper.id
              ? 'border-purple-500 ring-2 ring-purple-200'
              : 'border-slate-200 hover:border-purple-300'
          "
          @click="activeWallpaperId = wallpaper.id"
        >
          <div class="relative h-28 w-full overflow-hidden bg-slate-100">
            <img
              :src="wallpaper.thumbnail"
              :alt="wallpaper.name"
              class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div
              v-if="activeWallpaperId === wallpaper.id"
              class="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-white"
            >
              <Check class="h-4 w-4" />
            </div>
          </div>
          <div class="px-3 py-2 text-xs font-semibold text-slate-700">{{ wallpaper.name }}</div>
        </button>
      </div>

      <section class="rounded-2xl border border-purple-100 bg-purple-50/80 p-3">
        <label class="block">
          <span class="mb-1 block text-xs font-medium text-purple-700"
            >Contrast {{ activeContrast }}%</span
          >
          <input
            v-model.number="activeContrast"
            type="range"
            min="0"
            max="100"
            class="w-full accent-purple-600"
            style="accent-color: #9333ea"
          />
        </label>
      </section>

      <p v-if="saveError" class="text-xs text-red-600">{{ saveError }}</p>

      <button
        class="w-full rounded-xl bg-purple-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
        :disabled="savePending"
        @click="emit('save', { wallpaperId: activeWallpaperId, wallpaperContrast: activeContrast })"
      >
        {{ savePending ? 'Saving...' : 'Save wallpaper' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ArrowLeft, Check } from 'lucide-vue-next';
import type { ChatWallpaper } from '../../utils/wallpapers';

const props = defineProps<{
  wallpapers: ChatWallpaper[];
  selectedWallpaperId: string;
  selectedContrast: number;
  savePending: boolean;
  saveError: string;
}>();

const emit = defineEmits<{
  close: [];
  save: [payload: { wallpaperId: string; wallpaperContrast: number }];
}>();

const activeWallpaperId = ref(props.selectedWallpaperId);
const activeContrast = ref(props.selectedContrast);
const activeWallpaper = computed(
  () =>
    props.wallpapers.find((wallpaper) => wallpaper.id === activeWallpaperId.value) ||
    props.wallpapers[0]
);
const previewImageStyle = computed(() => ({
  filter: `contrast(${55 + activeContrast.value * 0.7}%) saturate(${65 + activeContrast.value * 0.55}%) brightness(${104 - activeContrast.value * 0.1}%)`,
}));
const previewOverlayStyle = computed(() => ({
  opacity: String(0.78 - activeContrast.value * 0.0042),
}));

watch(
  () => props.selectedWallpaperId,
  (nextValue) => {
    activeWallpaperId.value = nextValue;
  }
);

watch(
  () => props.selectedContrast,
  (nextValue) => {
    activeContrast.value = nextValue;
  }
);
</script>
