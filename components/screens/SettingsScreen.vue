<template>
  <div
    class="absolute inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-sm font-['Rethink_Sans']"
  >
    <div class="h-full w-full max-w-md overflow-y-auto border-l border-slate-200 bg-white">
      <div
        class="sticky top-0 z-10 mb-4 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur"
      >
        <h2 class="text-lg font-bold text-slate-900">Chat Settings</h2>
        <button
          class="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          @click="emit('close')"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <div class="space-y-3 px-4 pb-4">
        <section class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
          <h3 class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Profile</h3>
          <label class="block">
            <span class="mb-1 block text-xs font-medium text-slate-600">Partner nickname</span>
            <input
              v-model="profileName"
              class="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </label>
          <p v-if="saveError" class="text-xs text-red-600">{{ saveError }}</p>
          <button
            class="w-full rounded-xl bg-purple-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
            :disabled="savePending"
            @click="emit('save-profile', { name: profileName, statusMessage: profileStatus })"
          >
            {{ savePending ? 'Saving...' : 'Save profile' }}
          </button>
        </section>

        <section class="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
          <h3 class="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Appearance
          </h3>
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 text-left transition hover:border-purple-300"
            @click="showWallpaperScreen = true"
          >
            <img
              :src="selectedWallpaper.thumbnail"
              :alt="selectedWallpaper.name"
              class="h-14 w-14 rounded-xl object-cover"
            />
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-slate-800">
                {{ selectedWallpaper.name }}
              </p>
              <p class="text-xs text-slate-500">Tap to choose wallpaper and adjust contrast</p>
            </div>
            <ChevronRight class="h-4 w-4 text-slate-400" />
          </button>
          <p class="text-xs text-slate-500">Current contrast: {{ wallpaperContrast }}%</p>
          <p v-if="wallpaperSaveError" class="text-xs text-red-600">{{ wallpaperSaveError }}</p>
        </section>

        <section class="rounded-2xl border border-slate-200 bg-slate-50/80 p-3">
          <h3 class="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Calls
          </h3>
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-left transition hover:border-purple-300"
            @click="showCallHistoryScreen = true"
          >
            <div
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-700"
            >
              <Phone class="h-5 w-5" />
            </div>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-slate-800">Call History</p>
              <p class="text-xs text-slate-500">
                {{
                  callHistory.length === 0
                    ? 'No calls yet'
                    : `${callHistory.length} call${callHistory.length > 1 ? 's' : ''}`
                }}
              </p>
            </div>
            <ChevronRight class="h-4 w-4 text-slate-400" />
          </button>
        </section>

        <button
          class="w-full rounded-xl bg-purple-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
          @click="showLogoutConfirm = true"
        >
          Logout
        </button>
      </div>

      <WallpaperScreen
        v-if="showWallpaperScreen"
        :wallpapers="wallpapers"
        :selected-wallpaper-id="wallpaperId"
        :selected-contrast="wallpaperContrast"
        :save-pending="wallpaperSavePending"
        :save-error="wallpaperSaveError"
        @close="showWallpaperScreen = false"
        @save="handleSaveWallpaper"
      />

      <CallHistoryScreen
        v-if="showCallHistoryScreen"
        :call-history="callHistory"
        @close="showCallHistoryScreen = false"
      />

      <div
        v-if="showLogoutConfirm"
        class="absolute inset-0 z-30 flex items-center justify-center bg-black/45 p-4"
      >
        <div class="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl">
          <h4 class="text-base font-bold text-slate-900">Log out?</h4>
          <p class="mt-1 text-sm text-slate-600">
            Are you sure you want to log out? You will be taken back to the login page.
          </p>
          <div class="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              class="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              @click="showLogoutConfirm = false"
            >
              Cancel
            </button>
            <button
              type="button"
              class="rounded-xl bg-purple-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
              @click="confirmLogout"
            >
              Yes, log out
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { ChevronRight, Phone, X } from 'lucide-vue-next';
import { getWallpaperById, getWallpapers } from '../../utils/wallpapers';
import CallHistoryScreen from './CallHistoryScreen.vue';
import WallpaperScreen from './WallpaperScreen.vue';

const props = defineProps<{
  callHistory: Array<{
    id: string;
    label: string;
    when: string;
    detail: string;
    status?: 'active' | 'completed' | 'missed' | 'declined' | 'canceled';
  }>;
  currentName: string;
  currentStatusMessage: string;
  currentWallpaperId: string;
  currentWallpaperContrast: number;
  partnerName: string;
  partnerAvatar: string;
  savePending: boolean;
  saveError: string;
  wallpaperSavePending: boolean;
  wallpaperSaveError: string;
}>();

const emit = defineEmits<{
  close: [];
  logout: [];
  'save-profile': [payload: { name: string; statusMessage: string }];
  'save-wallpaper': [payload: { wallpaperId: string; wallpaperContrast: number }];
}>();

const profileName = ref(props.currentName);
const profileStatus = ref(props.currentStatusMessage);
const wallpaperId = ref(props.currentWallpaperId);
const wallpaperContrast = ref(props.currentWallpaperContrast);
const showWallpaperScreen = ref(false);
const showCallHistoryScreen = ref(false);
const showLogoutConfirm = ref(false);
const wallpapers = getWallpapers();
const selectedWallpaper = computed(() => getWallpaperById(wallpaperId.value));

const handleSaveWallpaper = (payload: { wallpaperId: string; wallpaperContrast: number }) => {
  wallpaperId.value = payload.wallpaperId;
  wallpaperContrast.value = payload.wallpaperContrast;
  emit('save-wallpaper', payload);
  showWallpaperScreen.value = false;
};

const confirmLogout = () => {
  showLogoutConfirm.value = false;
  emit('logout');
};

watch(
  () => props.currentName,
  (nextValue) => {
    profileName.value = nextValue;
  }
);

watch(
  () => props.currentStatusMessage,
  (nextValue) => {
    profileStatus.value = nextValue;
  }
);

watch(
  () => props.currentWallpaperId,
  (nextValue) => {
    wallpaperId.value = nextValue;
  }
);

watch(
  () => props.currentWallpaperContrast,
  (nextValue) => {
    wallpaperContrast.value = nextValue;
  }
);
</script>
