<template>
  <div
    class="absolute inset-0 z-40 mx-auto flex h-[100dvh] min-h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-black font-['Rethink_Sans'] text-white md:max-w-md"
  >
    <video
      ref="remoteVideoElement"
      class="absolute inset-0 h-full w-full object-cover"
      autoplay
      playsinline
    ></video>
    <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/70"></div>

    <header class="relative z-10 flex items-start justify-between px-5 pb-4 pt-7">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">Video Call</p>
        <h1 class="mt-1 text-xl font-bold">{{ partnerName }}</h1>
        <p class="text-xs text-white/75">{{ statusLabel }}</p>
        <p class="mt-1 text-sm font-semibold tracking-[0.08em] text-white/90">
          {{ callTimerLabel }}
        </p>
        <div v-if="showMicWave" class="mic-wave mt-2" aria-hidden="true">
          <span
            v-for="(barLevel, index) in micBars"
            :key="index"
            class="mic-wave-bar"
            :style="{ '--level': barLevel.toFixed(3) }"
          ></span>
        </div>
      </div>
      <div
        v-if="isActionLocked"
        class="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-sm"
      >
        {{ pendingOperationLabel }}
      </div>
    </header>

    <main class="relative z-10 flex-1">
      <video
        ref="localVideoElement"
        muted
        autoplay
        playsinline
        class="absolute bottom-4 right-4 h-36 w-24 rounded-2xl border border-white/40 bg-black/70 object-cover shadow-xl"
      ></video>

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

      <audio ref="remoteAudioElement" autoplay playsinline></audio>
    </main>

    <footer class="relative z-10 px-5 pb-10">
      <div
        v-if="lastError"
        class="mb-3 rounded-xl border border-red-300/60 bg-red-500/20 px-3 py-2 text-xs font-medium text-red-100"
      >
        {{ lastError }}
      </div>

      <div v-if="phase === 'ringing-incoming'" class="flex items-center justify-center gap-4">
        <button
          class="h-14 w-14 rounded-full bg-red-500 text-white shadow-md shadow-red-900/30 transition-colors hover:bg-red-600"
          :disabled="isActionLocked"
          @click="emit('reject-call')"
        >
          <PhoneOff class="mx-auto h-5 w-5" />
        </button>
        <button
          class="h-14 w-14 rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-900/30 transition-colors hover:bg-emerald-600"
          :disabled="isActionLocked"
          @click="emit('accept-call')"
        >
          <Phone class="mx-auto h-5 w-5" />
        </button>
      </div>

      <div
        v-else
        class="mx-auto flex w-fit items-center justify-center gap-4 rounded-full border border-white/25 bg-black/45 px-5 py-4 backdrop-blur-md"
      >
        <button
          class="h-12 w-12 rounded-full transition-all duration-200"
          :class="
            isMuted
              ? 'bg-[var(--purple-600)] text-white shadow-md shadow-[var(--purple-900)]/40'
              : 'bg-white/20 text-white hover:bg-white/30'
          "
          :disabled="isActionLocked"
          @click="emit('toggle-mute')"
        >
          <MicOff v-if="isMuted" class="mx-auto h-5 w-5" />
          <Mic v-else class="mx-auto h-5 w-5" />
        </button>

        <button
          class="h-12 w-12 rounded-full transition-all duration-200"
          :class="
            isCameraEnabled
              ? 'bg-[var(--purple-600)] text-white shadow-md shadow-[var(--purple-900)]/40'
              : 'bg-white/20 text-white hover:bg-white/30'
          "
          :disabled="isActionLocked"
          @click="emit('toggle-camera')"
        >
          <Video class="mx-auto h-5 w-5" />
        </button>

        <div class="h-8 w-px bg-white/30"></div>

        <button
          class="h-12 w-12 rounded-full bg-red-500 text-white shadow-md shadow-red-900/30 transition-all duration-200 hover:bg-red-600"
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
  statusLabel: string;
  callTimerLabel: string;
  phase: CallPhase;
  isMuted: boolean;
  hasRemoteVideo: boolean;
  micLevel: number;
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

const showMicWave = computed(() => props.phase === 'joined' && !props.isMuted);
const micBars = computed(() => {
  const level = Math.max(0, Math.min(1, props.micLevel || 0));
  const shape = [0.38, 0.58, 0.88, 1, 0.9, 0.62, 0.42];
  return shape.map((weight) => Math.min(1, 0.14 + level * weight));
});
</script>

<style scoped>
.mic-wave {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 20px;
}

.mic-wave-bar {
  width: 4px;
  height: 18px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  transform-origin: center bottom;
  transform: translateZ(0) scaleY(var(--level, 0.18));
  will-change: transform, opacity;
  opacity: calc(0.45 + var(--level, 0.18) * 0.55);
  transition:
    transform 80ms linear,
    opacity 80ms linear;
}
</style>
