<template>
  <div
    class="absolute inset-0 z-40 mx-auto flex h-[100dvh] min-h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-white font-['Rethink_Sans'] md:max-w-md"
  >
    <div class="absolute inset-0 z-0 bg-gradient-to-b from-white via-purple-50 to-purple-100"></div>
    <div
      class="pointer-events-none absolute left-1/2 top-0 z-0 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-purple-300/20 blur-3xl"
    ></div>

    <header class="relative z-10 flex items-center justify-between px-5 pb-3 pt-6">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">
          {{ modeLabel }}
        </p>
        <h1 class="text-xl font-bold text-slate-900">{{ partnerName }}</h1>
        <p class="text-xs text-slate-500">{{ statusLabel }}</p>
        <p class="mt-1 text-sm font-semibold tracking-[0.08em] text-slate-700">
          {{ callTimerLabel }}
        </p>
      </div>
      <div
        v-if="isActionLocked"
        class="rounded-full bg-purple-100 px-3 py-1 text-[11px] font-semibold text-purple-700"
      >
        {{ pendingOperationLabel }}
      </div>
    </header>

    <main class="relative z-10 flex flex-1 items-center justify-center px-5 pb-5">
      <div
        v-if="mode === 'video'"
        class="relative h-full w-full overflow-hidden rounded-3xl border border-white/70 bg-slate-900/90 shadow-2xl"
      >
        <video
          ref="remoteVideoElement"
          class="h-full w-full object-cover"
          autoplay
          playsinline
        ></video>
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        ></div>
        <div
          v-if="phase === 'joined' && !hasRemoteVideo"
          class="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            class="rounded-2xl border border-white/35 bg-black/45 px-4 py-3 text-center backdrop-blur-sm"
          >
            <p class="text-sm font-semibold text-white">Camera is off</p>
            <p class="mt-1 text-xs text-white/75">{{ partnerName }} is in audio mode</p>
          </div>
        </div>
        <video
          ref="localVideoElement"
          muted
          autoplay
          playsinline
          class="absolute bottom-3 right-3 h-28 w-20 rounded-2xl border border-white/40 bg-black object-cover shadow-xl"
        ></video>
      </div>

      <div v-else class="flex flex-col items-center justify-center text-center">
        <div class="relative mb-8 flex items-center justify-center">
          <div class="pulse-ring-outer absolute rounded-full"></div>
          <div class="pulse-ring-inner absolute rounded-full"></div>
          <div
            class="relative h-44 w-44 overflow-hidden rounded-full ring-4 ring-white shadow-2xl shadow-purple-200"
          >
            <img :src="partnerAvatar" :alt="partnerName" class="h-full w-full object-cover" />
          </div>
        </div>
        <p class="text-sm font-semibold uppercase tracking-wide text-purple-400">Voice Call</p>
        <div v-if="showMicWave" class="voice-reactive-wave mt-4" aria-hidden="true">
          <span
            v-for="(barLevel, index) in micBars"
            :key="index"
            class="voice-reactive-wave-bar"
            :style="{ '--level': barLevel.toFixed(3) }"
          ></span>
        </div>
        <p v-else class="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          Mic muted
        </p>
      </div>

      <audio ref="remoteAudioElement" autoplay playsinline></audio>
    </main>

    <footer class="relative z-10 px-5 pb-10">
      <div
        v-if="lastError"
        class="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600"
      >
        {{ lastError }}
      </div>

      <div v-if="phase === 'ringing-incoming'" class="flex items-center justify-center gap-4">
        <button
          class="h-14 w-14 rounded-full bg-red-500 text-white shadow-md shadow-red-200 transition-colors hover:bg-red-600"
          :disabled="isActionLocked"
          @click="emit('reject-call')"
        >
          <PhoneOff class="mx-auto h-5 w-5" />
        </button>
        <button
          class="h-14 w-14 rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-200 transition-colors hover:bg-emerald-600"
          :disabled="isActionLocked"
          @click="emit('accept-call')"
        >
          <Phone class="mx-auto h-5 w-5" />
        </button>
      </div>

      <div
        v-else
        class="flex items-center justify-center gap-4 rounded-full border border-purple-100 bg-white px-5 py-4 shadow-lg shadow-purple-100"
      >
        <button
          class="h-12 w-12 rounded-full transition-all duration-200"
          :class="
            isMuted
              ? 'bg-purple-600 text-white shadow-md shadow-purple-300'
              : 'bg-purple-50 text-gray-400 hover:bg-purple-100 hover:text-purple-500'
          "
          :disabled="isActionLocked"
          @click="emit('toggle-mute')"
        >
          <MicOff v-if="isMuted" class="mx-auto h-5 w-5" />
          <Mic v-else class="mx-auto h-5 w-5" />
        </button>

        <button
          v-if="mode === 'video'"
          class="h-12 w-12 rounded-full transition-all duration-200"
          :class="
            isCameraEnabled
              ? 'bg-purple-600 text-white shadow-md shadow-purple-300'
              : 'bg-purple-50 text-gray-400 hover:bg-purple-100 hover:text-purple-500'
          "
          :disabled="isActionLocked"
          @click="emit('toggle-camera')"
        >
          <Video class="mx-auto h-5 w-5" />
        </button>

        <div class="h-8 w-px bg-purple-100"></div>

        <button
          class="h-12 w-12 rounded-full bg-red-500 text-white shadow-md shadow-red-200 transition-all duration-200 hover:bg-red-600"
          :disabled="isActionLocked"
          @click="emit('end-call')"
        >
          <PhoneOff class="mx-auto h-5 w-5" />
        </button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Mic, MicOff, Phone, PhoneOff, Video } from 'lucide-vue-next';

type CallPhase =
  | 'idle'
  | 'starting'
  | 'ringing-incoming'
  | 'ringing-outgoing'
  | 'joining'
  | 'joined'
  | 'leaving'
  | 'ended'
  | 'error';

const props = defineProps<{
  partnerName: string;
  partnerAvatar: string;
  mode: 'voice' | 'video';
  phase: CallPhase;
  hasRemoteVideo: boolean;
  micLevel: number;
  statusLabel: string;
  callTimerLabel: string;
  isMuted: boolean;
  isCameraEnabled: boolean;
  isActionLocked: boolean;
  pendingOperationLabel: string;
  lastError: string;
}>();

const emit = defineEmits<{
  'accept-call': [];
  'bind-local-video': [element: HTMLVideoElement | null];
  'bind-remote-audio': [element: HTMLAudioElement | null];
  'bind-remote-video': [element: HTMLVideoElement | null];
  'end-call': [];
  'reject-call': [];
  'toggle-camera': [];
  'toggle-mute': [];
}>();

const localVideoElement = ref<HTMLVideoElement | null>(null);
const remoteVideoElement = ref<HTMLVideoElement | null>(null);
const remoteAudioElement = ref<HTMLAudioElement | null>(null);

watch(localVideoElement, (element) => emit('bind-local-video', element), { immediate: true });
watch(remoteVideoElement, (element) => emit('bind-remote-video', element), { immediate: true });
watch(remoteAudioElement, (element) => emit('bind-remote-audio', element), { immediate: true });

const modeLabel = computed(() => (props.mode === 'video' ? 'Video Call' : 'Voice Call'));
const showMicWave = computed(() => props.phase === 'joined' && !props.isMuted);
const micBars = computed(() => {
  const level = Math.max(0, Math.min(1, props.micLevel || 0));
  const shape = [0.34, 0.52, 0.76, 0.98, 1, 0.92, 0.72, 0.5, 0.36];
  return shape.map((weight) => Math.min(1, 0.12 + level * weight));
});
</script>

<style scoped>
.voice-reactive-wave {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 6px;
  height: 64px;
}

.voice-reactive-wave-bar {
  width: 8px;
  height: 56px;
  border-radius: 999px;
  background: linear-gradient(to top, rgba(126, 34, 206, 0.95), rgba(192, 132, 252, 0.9));
  transform-origin: center bottom;
  transform: translateZ(0) scaleY(var(--level, 0.18));
  will-change: transform, opacity;
  opacity: calc(0.4 + var(--level, 0.18) * 0.6);
  transition:
    transform 70ms linear,
    opacity 70ms linear;
}

.pulse-ring-outer {
  width: calc(100% + 48px);
  height: calc(100% + 48px);
  background: rgba(147, 51, 234, 0.08);
  animation: pulse-outer 2.4s ease-in-out infinite;
}

.pulse-ring-inner {
  width: calc(100% + 24px);
  height: calc(100% + 24px);
  background: rgba(147, 51, 234, 0.14);
  animation: pulse-inner 2.4s ease-in-out infinite 0.4s;
}

@keyframes pulse-outer {
  0%,
  100% {
    transform: scale(0.95);
    opacity: 0.6;
  }

  50% {
    transform: scale(1.05);
    opacity: 1;
  }
}

@keyframes pulse-inner {
  0%,
  100% {
    transform: scale(0.97);
    opacity: 0.7;
  }

  50% {
    transform: scale(1.03);
    opacity: 1;
  }
}
</style>
