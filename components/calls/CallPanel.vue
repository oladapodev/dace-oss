<template>
  <div>
    <h3>Voice and video</h3>

    <div>Partner: {{ partnerName || 'Unknown partner' }}</div>
    <div>{{ partnerOnline ? 'online' : 'offline' }}</div>
    <div>Partner last seen: {{ formatTimestamp(partnerLastSeen) }}</div>
    <div>Stream {{ connectionLabel }}</div>
    <div>Call {{ callPhaseLabel }}</div>
    <div>Action: {{ pendingOperationLabel }}</div>
    <div v-if="currentMode">Current mode: {{ currentMode }}</div>
    <div v-if="currentCallId">Call ID: {{ currentCallId }}</div>
    <div>Remote participant: {{ remoteParticipantLabel }}</div>
    <div v-if="lastCallEventType">Last Stream call event: {{ lastCallEventType }}</div>
    <div v-if="lastClientEventType">Last Stream client event: {{ lastClientEventType }}</div>
    <div v-if="lastError">{{ lastError }}</div>

    <div>
      <button :disabled="!canStartCall" @click="emit('startVoiceCall')">
        {{ pendingOperation === 'start-voice' ? 'Starting voice...' : 'Start voice call' }}
      </button>
      <button :disabled="!canStartCall" @click="emit('startVideoCall')">
        {{ pendingOperation === 'start-video' ? 'Starting video...' : 'Start video call' }}
      </button>
      <button v-if="canAcceptCall" :disabled="isActionLocked" @click="emit('acceptCall')">
        {{ pendingOperation === 'accept' ? 'Accepting...' : 'Accept call' }}
      </button>
      <button v-if="canRejectCall" :disabled="isActionLocked" @click="emit('rejectCall')">
        {{
          pendingOperation === 'reject'
            ? 'Working...'
            : callPhaseLabel === 'ringing outgoing'
              ? 'Cancel call'
              : 'Reject call'
        }}
      </button>
      <button v-if="canLeaveCall" :disabled="isActionLocked" @click="emit('leaveCall')">
        {{ pendingOperation === 'leave' ? 'Leaving...' : 'Leave call' }}
      </button>
      <button v-if="canEndCall" :disabled="isActionLocked" @click="emit('endCall')">
        {{ pendingOperation === 'end' ? 'Ending...' : 'End call' }}
      </button>
    </div>

    <div>
      <button :disabled="!canToggleMute" @click="emit('toggleMute')">
        {{
          pendingOperation === 'toggle-mute'
            ? 'Updating microphone...'
            : isMuted
              ? 'Unmute microphone'
              : 'Mute microphone'
        }}
      </button>
      <button :disabled="!canToggleCamera" @click="emit('toggleCamera')">
        {{
          pendingOperation === 'toggle-camera'
            ? 'Updating camera...'
            : isCameraEnabled
              ? 'Turn camera off'
              : 'Turn camera on'
        }}
      </button>
    </div>

    <div>
      <div>Local stream</div>
      <video :ref="localVideoRef" autoplay muted playsinline></video>
    </div>

    <div>
      <div>Remote stream</div>
      <video :ref="remoteVideoRef" autoplay playsinline></video>
      <audio :ref="remoteAudioRef" autoplay playsinline></audio>
    </div>
  </div>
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
