<template>
  <section
    class="flex h-full min-h-0 flex-col bg-gradient-to-b from-slate-100 via-slate-50 to-white font-['Rethink_Sans']"
  >
    <header class="shrink-0 border-b border-slate-200/70 bg-white/80 px-4 py-3 backdrop-blur">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Love Chat</p>
      <div class="mt-1 flex items-center justify-between">
        <h2 class="text-lg font-bold text-slate-900">{{ currentAccountName }}</h2>
        <span
          class="rounded-full border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-500"
        >
          Slot {{ currentSlot }}
        </span>
      </div>
    </header>

    <div class="min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-3 space-y-3">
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

      <div class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <ChatMessageList
          :current-slot="currentSlot"
          :messages="messages"
          :partner-name="partnerName"
          :partner-typing="partnerTyping"
          @open-gif="emit('openGif', $event)"
        />
      </div>

      <div class="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
        <EmojiPicker :emojis="emojis" @select="emit('appendEmoji', $event)" />
      </div>

      <div class="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
        <h3 class="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Message</h3>
        <textarea
          :value="messageDraft"
          rows="3"
          class="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-purple-300 focus:ring"
          placeholder="Type something sweet..."
          @input="handleDraftInput"
        ></textarea>
        <div class="mt-2 flex items-center gap-2">
          <button
            class="rounded-xl bg-purple-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-60"
            :disabled="messagePending"
            @click="emit('sendTextMessage')"
          >
            {{ messagePending ? 'Sending...' : 'Send text' }}
          </button>
          <button
            class="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"
            @click="emit('clearDraft')"
          >
            Clear
          </button>
        </div>
        <p v-if="messageError" class="mt-2 text-xs text-red-600">{{ messageError }}</p>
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
  </section>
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
