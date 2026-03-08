<template>
  <div>
    <div>
      <h2>Chat interface</h2>
      <div>Signed in as {{ currentAccountName }} (slot {{ currentSlot }})</div>
    </div>

    <CallPanel
      :call-phase-label="callPhaseLabel"
      :can-accept-call="canAcceptCall"
      :can-end-call="canEndCall"
      :can-leave-call="canLeaveCall"
      :can-reject-call="canRejectCall"
      :can-start-call="canStartCall"
      :can-toggle-camera="canToggleCamera"
      :can-toggle-mute="canToggleMute"
      :connection-label="streamConnectionLabel"
      :current-call-id="streamCurrentCallId"
      :current-mode="streamCurrentMode"
      :is-action-locked="streamIsActionLocked"
      :is-camera-enabled="streamIsCameraEnabled"
      :is-muted="streamIsMuted"
      :last-call-event-type="streamLastCallEventType"
      :last-client-event-type="streamLastClientEventType"
      :last-error="streamLastError"
      :local-video-ref="localVideoRef"
      :partner-last-seen="partnerLastSeen"
      :partner-name="partnerName"
      :partner-online="partnerOnline"
      :pending-operation="streamPendingOperation"
      :pending-operation-label="streamPendingOperationLabel"
      :remote-audio-ref="remoteAudioRef"
      :remote-participant-label="remoteParticipantLabel"
      :remote-video-ref="remoteVideoRef"
      @accept-call="emit('acceptCall')"
      @end-call="emit('endCall')"
      @leave-call="emit('leaveCall')"
      @reject-call="emit('rejectCall')"
      @start-video-call="emit('startVideoCall')"
      @start-voice-call="emit('startVoiceCall')"
      @toggle-camera="emit('toggleCamera')"
      @toggle-mute="emit('toggleMute')"
    />

    <ChatMessageList
      :current-slot="currentSlot"
      :messages="messages"
      :partner-name="partnerName"
      :partner-typing="partnerTyping"
      @open-gif="emit('openGif', $event)"
    />

    <EmojiPicker :emojis="emojis" @select="emit('appendEmoji', $event)" />

    <div>
      <h3>Text message</h3>
      <textarea :value="messageDraft" rows="5" @input="handleDraftInput"></textarea>
      <div>
        <button :disabled="messagePending" @click="emit('sendTextMessage')">
          {{ messagePending ? 'Sending...' : 'Send text' }}
        </button>
        <button @click="emit('clearDraft')">Clear text</button>
      </div>
      <p v-if="messageError">{{ messageError }}</p>
    </div>

    <GifPicker
      :error="giphyError"
      :is-searching="giphySearching"
      :results="gifResults"
      :search-term="gifSearchTerm"
      @clear="emit('clearGifResults')"
      @open="emit('openGif', $event)"
      @search="emit('searchGifs')"
      @send="emit('sendGifMessage', $event)"
      @update:search-term="emit('update:gifSearchTerm', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Ref } from 'vue';
import type { GifResult } from '../../composables/useGiphy';
import type { MessageView } from '../../types/chat-ui';
import type { TimestampLike } from '../../utils/chat';

defineProps<{
  callPhaseLabel: string;
  canAcceptCall: boolean;
  canEndCall: boolean;
  canLeaveCall: boolean;
  canRejectCall: boolean;
  canStartCall: boolean;
  canToggleCamera: boolean;
  canToggleMute: boolean;
  currentAccountName: string;
  currentSlot: number;
  emojis: string[];
  giphyError: string;
  giphySearching: boolean;
  gifResults: GifResult[];
  gifSearchTerm: string;
  localVideoRef: Ref<HTMLVideoElement | null>;
  messageDraft: string;
  messageError: string;
  messagePending: boolean;
  messages: MessageView[];
  partnerLastSeen: TimestampLike;
  partnerName: string;
  partnerOnline: boolean;
  partnerTyping: boolean;
  remoteAudioRef: Ref<HTMLAudioElement | null>;
  remoteParticipantLabel: string;
  remoteVideoRef: Ref<HTMLVideoElement | null>;
  streamConnectionLabel: string;
  streamCurrentCallId: string;
  streamCurrentMode: string | null;
  streamIsActionLocked: boolean;
  streamIsCameraEnabled: boolean;
  streamIsMuted: boolean;
  streamLastCallEventType: string;
  streamLastClientEventType: string;
  streamLastError: string;
  streamPendingOperation: string | null;
  streamPendingOperationLabel: string;
}>();

const emit = defineEmits<{
  acceptCall: [];
  appendEmoji: [emoji: string];
  clearDraft: [];
  clearGifResults: [];
  endCall: [];
  leaveCall: [];
  openGif: [gifUrl: string];
  rejectCall: [];
  searchGifs: [];
  sendGifMessage: [gifUrl: string];
  sendTextMessage: [];
  startVideoCall: [];
  startVoiceCall: [];
  toggleCamera: [];
  toggleMute: [];
  'update:gifSearchTerm': [value: string];
  'update:messageDraft': [value: string];
}>();

function handleDraftInput(event: Event): void {
  emit('update:messageDraft', (event.target as HTMLTextAreaElement | null)?.value ?? '');
}
</script>
