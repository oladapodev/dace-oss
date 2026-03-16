<template>
  <section class="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Call</p>
        <h3 class="text-sm font-bold text-slate-800">{{ partnerName || 'Unknown partner' }}</h3>
        <p class="text-xs text-slate-500">
          {{ partnerOnline ? 'Online' : `Last seen ${formatTimestamp(partnerLastSeen)}` }}
        </p>
      </div>
      <span class="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
        {{ callPhaseLabel }}
      </span>
    </div>

    <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
      <button
        class="rounded-xl border border-slate-200 px-2 py-2 font-semibold text-slate-700 disabled:opacity-50"
        :disabled="!canStartCall"
        @click="emit('startVoiceCall')"
      >
        {{ pendingOperation === 'start-voice' ? 'Starting...' : 'Voice Call' }}
      </button>
      <button
        class="rounded-xl border border-slate-200 px-2 py-2 font-semibold text-slate-700 disabled:opacity-50"
        :disabled="!canStartCall"
        @click="emit('startVideoCall')"
      >
        {{ pendingOperation === 'start-video' ? 'Starting...' : 'Video Call' }}
      </button>

      <button
        v-if="canAcceptCall"
        class="rounded-xl bg-emerald-500 px-2 py-2 font-semibold text-white disabled:opacity-50"
        :disabled="isActionLocked"
        @click="emit('acceptCall')"
      >
        {{ pendingOperation === 'accept' ? 'Accepting...' : 'Accept' }}
      </button>

      <button
        v-if="canRejectCall"
        class="rounded-xl bg-orange-500 px-2 py-2 font-semibold text-white disabled:opacity-50"
        :disabled="isActionLocked"
        @click="emit('rejectCall')"
      >
        {{ callPhaseLabel === 'ringing outgoing' ? 'Cancel' : 'Reject' }}
      </button>

      <button
        v-if="canLeaveCall"
        class="rounded-xl border border-slate-300 px-2 py-2 font-semibold text-slate-700 disabled:opacity-50"
        :disabled="isActionLocked"
        @click="emit('leaveCall')"
      >
        Leave
      </button>

      <button
        v-if="canEndCall"
        class="rounded-xl bg-red-500 px-2 py-2 font-semibold text-white disabled:opacity-50"
        :disabled="isActionLocked"
        @click="emit('endCall')"
      >
        {{ pendingOperation === 'end' ? 'Ending...' : 'End' }}
      </button>
    </div>

    <div class="mt-2 flex items-center gap-2">
      <button
        class="rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 disabled:opacity-50"
        :disabled="!canToggleMute"
        @click="emit('toggleMute')"
      >
        {{ isMuted ? 'Unmute' : 'Mute' }}
      </button>
      <button
        class="rounded-lg border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-700 disabled:opacity-50"
        :disabled="!canToggleCamera"
        @click="emit('toggleCamera')"
      >
        {{ isCameraEnabled ? 'Camera off' : 'Camera on' }}
      </button>
      <span class="truncate text-[11px] text-slate-400">{{ pendingOperationLabel }}</span>
    </div>

    <p
      v-if="lastError"
      class="mt-2 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-xs text-red-700"
    >
      {{ lastError }}
    </p>

    <div class="mt-3 grid grid-cols-2 gap-2">
      <div class="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
        <p class="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Local
        </p>
        <video
          :ref="localVideoRef"
          autoplay
          muted
          playsinline
          class="h-24 w-full object-cover"
        ></video>
      </div>
      <div class="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
        <p class="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Remote
        </p>
        <video :ref="remoteVideoRef" autoplay playsinline class="h-24 w-full object-cover"></video>
        <audio :ref="remoteAudioRef" autoplay playsinline></audio>
      </div>
    </div>

    <div class="mt-2 grid grid-cols-2 gap-2 text-[10px] text-slate-400">
      <p class="truncate">Stream: {{ connectionLabel }}</p>
      <p class="truncate">Mode: {{ currentMode || 'none' }}</p>
      <p class="truncate">Remote: {{ remoteParticipantLabel }}</p>
      <p class="truncate">Call ID: {{ currentCallId || '-' }}</p>
      <p class="truncate">Last call event: {{ lastCallEventType || '-' }}</p>
      <p class="truncate">Last client event: {{ lastClientEventType || '-' }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import type { TimestampLike } from '../../utils/chat';
import { formatTimestamp } from '../../utils/chat';

defineProps<{
  callPhaseLabel: string;
  canAcceptCall: boolean;
  canEndCall: boolean;
  canLeaveCall: boolean;
  canRejectCall: boolean;
  canStartCall: boolean;
  canToggleCamera: boolean;
  canToggleMute: boolean;
  connectionLabel: string;
  currentCallId: string;
  currentMode: string | null;
  isActionLocked: boolean;
  isCameraEnabled: boolean;
  isMuted: boolean;
  lastCallEventType: string;
  lastClientEventType: string;
  lastError: string;
  localVideoRef: Ref<HTMLVideoElement | null>;
  partnerLastSeen: TimestampLike;
  partnerName: string;
  partnerOnline: boolean;
  pendingOperation: string | null;
  pendingOperationLabel: string;
  remoteAudioRef: Ref<HTMLAudioElement | null>;
  remoteParticipantLabel: string;
  remoteVideoRef: Ref<HTMLVideoElement | null>;
}>();

const emit = defineEmits<{
  acceptCall: [];
  endCall: [];
  leaveCall: [];
  rejectCall: [];
  startVideoCall: [];
  startVoiceCall: [];
  toggleCamera: [];
  toggleMute: [];
}>();
</script>
