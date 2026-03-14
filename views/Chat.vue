<template>
  <div
    class="relative mx-auto flex h-[100dvh] w-full max-w-none min-h-0 flex-col overflow-hidden border-x-0 border-slate-200 bg-slate-100 font-['Rethink_Sans'] shadow-none md:max-w-md md:border-x md:shadow-2xl"
  >
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-300"
        :style="chatWallpaperImageStyle"
      ></div>
      <div
        class="absolute inset-0 bg-[#f2f0eb] transition-opacity duration-300"
        :style="chatWallpaperOverlayStyle"
      ></div>
    </div>

    <!-- Sticky Header -->
    <header
      class="sticky top-0 z-10 flex shrink-0 items-center border-b border-slate-200/60 bg-white/75 px-3 py-2.5 shadow-sm backdrop-blur-sm"
    >
      <button class="mr-2 rounded-full p-1.5 transition-colors hover:bg-slate-100" @click="goBack">
        <ArrowLeft class="w-5 h-5 text-slate-600" />
      </button>
      <div class="relative">
        <div
          class="size-9 rounded-full border border-slate-100 bg-cover bg-center"
          :style="{ backgroundImage: `url(${partnerAvatar})` }"
        ></div>
        <div
          v-if="isPartnerOnline"
          class="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white rounded-full"
        ></div>
      </div>
      <div class="ml-2.5 min-w-0 flex-1">
        <h2 class="truncate text-base font-bold leading-tight text-slate-900">{{ partnerName }}</h2>
        <p :class="partnerActivityClass" class="text-xs font-medium">
          {{ partnerActivityLabel }}
        </p>
        <p
          v-if="partnerStatusMessage"
          class="mt-0.5 max-w-[180px] truncate text-[11px] text-slate-400"
        >
          {{ partnerStatusMessage }}
        </p>
      </div>
      <div class="flex items-center gap-1.5">
        <button
          class="rounded-xl p-2 text-slate-500 transition-all hover:bg-purple-50 hover:text-[var(--purple-500)]"
          @click="startVideoCall"
        >
          <Video class="h-4.5 w-4.5" />
        </button>
        <button
          class="rounded-xl p-2 text-slate-500 transition-all hover:bg-purple-50 hover:text-[var(--purple-500)]"
          @click="startVoiceCall"
        >
          <Phone class="h-4.5 w-4.5" />
        </button>
        <button
          class="rounded-xl p-2 text-slate-500 transition-all hover:bg-purple-50 hover:text-[var(--purple-500)]"
          @click="openSettings"
        >
          <MoreVertical class="h-4.5 w-4.5" />
        </button>
      </div>
    </header>

    <SettingsScreen
      v-if="showSettings"
      :call-history="recentCallHistory"
      :current-name="currentSettings.partnerNickname || partnerAccount?.name || ''"
      :current-status-message="currentAccount?.statusMessage || ''"
      :current-wallpaper-contrast="currentWallpaperContrast"
      :current-wallpaper-id="currentWallpaperId"
      :partner-avatar="partnerAvatar"
      :partner-name="partnerName"
      :save-error="profileSaveError"
      :save-pending="profileSavePending"
      :wallpaper-save-error="wallpaperSaveError"
      :wallpaper-save-pending="wallpaperSavePending"
      @close="showSettings = false"
      @logout="handleLogout"
      @save-profile="saveProfile"
      @save-wallpaper="saveWallpaper"
    />

    <!-- Call toast (unavailable / missed / declined) -->
    <Transition name="banner-slide">
      <div
        v-if="callToast"
        class="absolute left-3 right-3 top-20 z-40 flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-sm"
        :class="
          callToast.type === 'missed'
            ? 'border-amber-200 bg-amber-50/95 text-amber-800'
            : callToast.type === 'declined'
              ? 'border-orange-200 bg-orange-50/95 text-orange-800'
              : 'border-slate-200 bg-white/95 text-slate-700'
        "
      >
        <PhoneOff v-if="callToast.type === 'declined'" class="h-4 w-4 shrink-0 text-orange-500" />
        <PhoneMissed
          v-else
          class="h-4 w-4 shrink-0"
          :class="callToast.type === 'missed' ? 'text-amber-500' : 'text-slate-400'"
        />
        <p class="flex-1 text-sm font-medium">{{ callToast.message }}</p>
        <button class="text-current opacity-50 hover:opacity-80" @click="callToast = null">
          <X class="h-4 w-4" />
        </button>
      </div>
    </Transition>

    <IncomingCallScreen
      v-if="isIncomingCallScreenVisible"
      :is-action-locked="stream.isActionLocked.value"
      :last-error="stream.lastError.value"
      :mode="activeCallMode"
      :partner-avatar="partnerAvatar"
      :partner-name="partnerName"
      :pending-operation-label="stream.pendingOperationLabel.value"
      @accept="acceptIncomingCall"
      @decline="declineIncomingCall"
    />

    <VideoCallView
      v-if="isCallOverlayVisible && activeCallMode === 'video'"
      :is-action-locked="stream.isActionLocked.value"
      :is-camera-enabled="stream.isCameraEnabled.value"
      :has-remote-video="stream.hasRemoteVideo.value"
      :is-muted="stream.isMuted.value"
      :last-error="stream.lastError.value"
      :mic-level="stream.micLevel.value"
      :partner-name="partnerName"
      :pending-operation-label="stream.pendingOperationLabel.value"
      :phase="stream.phase.value"
      :status-label="callStatusLabel"
      :call-timer-label="callTimerLabel"
      @accept-call="acceptIncomingCall"
      @bind-local-video="bindLocalVideo"
      @bind-remote-audio="bindRemoteAudio"
      @bind-remote-video="bindRemoteVideo"
      @end-call="endCurrentCall"
      @reject-call="rejectCurrentCall"
      @toggle-camera="toggleCamera"
      @toggle-mute="toggleMute"
    />

    <VoiceCallView
      v-else-if="isCallOverlayVisible"
      :is-action-locked="stream.isActionLocked.value"
      :is-camera-enabled="stream.isCameraEnabled.value"
      :has-remote-video="stream.hasRemoteVideo.value"
      :is-muted="stream.isMuted.value"
      :last-error="stream.lastError.value"
      :mic-level="stream.micLevel.value"
      :mode="activeCallMode"
      :partner-avatar="partnerAvatar"
      :partner-name="partnerName"
      :pending-operation-label="stream.pendingOperationLabel.value"
      :phase="stream.phase.value"
      :status-label="callStatusLabel"
      :call-timer-label="callTimerLabel"
      @accept-call="acceptIncomingCall"
      @bind-local-video="bindLocalVideo"
      @bind-remote-audio="bindRemoteAudio"
      @bind-remote-video="bindRemoteVideo"
      @end-call="endCurrentCall"
      @reject-call="rejectCurrentCall"
      @toggle-camera="toggleCamera"
      @toggle-mute="toggleMute"
    />

    <!-- Chat Area -->
    <main
      class="custom-scrollbar relative z-10 min-h-0 flex-1 overflow-y-auto"
      ref="chatContainer"
      @scroll="handleChatScroll"
    >
      <div class="relative z-10 space-y-3 p-3 pb-4">
        <section
          v-if="currentAccount?.statusMessage"
          class="rounded-2xl border border-white/70 bg-white/80 px-3 py-2 shadow-sm backdrop-blur-sm"
        >
          <div class="flex items-center gap-2 min-w-0">
            <span class="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400"
              >Status</span
            >
            <p class="min-w-0 truncate text-xs text-slate-600">
              {{ currentAccount.statusMessage }}
            </p>
          </div>
        </section>

        <!-- Conversation timeline -->
        <template v-for="entry in conversationTimelineWithDividers" :key="entry.key">
          <div v-if="entry.showDateDivider" class="my-3 flex justify-center">
            <span :class="dateDividerClass">{{ entry.dayLabel }}</span>
          </div>

          <div v-if="entry.type === 'active-call'" class="flex justify-center">
            <div
              class="flex max-w-[88%] items-center gap-3 rounded-2xl border border-sky-200 bg-white/90 px-4 py-3 text-center shadow-sm backdrop-blur-sm"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-500"
              >
                <PhoneIncoming class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800">{{ entry.callText }}</p>
                <p class="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-sky-500">
                  Calling • {{ formatTime(entry.timestamp) }}
                </p>
              </div>
            </div>
          </div>

          <div v-else-if="entry.type === 'declined-call'" class="flex justify-center">
            <div
              class="flex max-w-[88%] items-center gap-3 rounded-2xl border border-orange-200 bg-white/90 px-4 py-3 text-center shadow-sm backdrop-blur-sm"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500"
              >
                <PhoneOff class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800">{{ entry.callText }}</p>
                <p class="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-orange-500">
                  Declined call • {{ formatTime(entry.timestamp) }}
                </p>
              </div>
            </div>
          </div>

          <div v-else-if="entry.type === 'canceled-call'" class="flex justify-center">
            <div
              class="flex max-w-[88%] items-center gap-3 rounded-2xl border border-slate-300 bg-white/90 px-4 py-3 text-center shadow-sm backdrop-blur-sm"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
              >
                <PhoneOff class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800">{{ entry.callText }}</p>
                <p class="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Canceled call • {{ formatTime(entry.timestamp) }}
                </p>
              </div>
            </div>
          </div>

          <div v-else-if="entry.type === 'missed-call'" class="flex justify-center">
            <div
              class="flex max-w-[88%] items-center gap-3 rounded-2xl border border-red-200 bg-white/90 px-4 py-3 text-center shadow-sm backdrop-blur-sm"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500"
              >
                <PhoneMissed class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800">{{ entry.callText }}</p>
                <p class="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-red-500">
                  Missed call • {{ formatTime(entry.timestamp) }}
                </p>
              </div>
            </div>
          </div>

          <div v-else-if="entry.type === 'completed-call'" class="flex justify-center">
            <div
              class="flex max-w-[88%] items-center gap-3 rounded-2xl border border-purple-200 bg-white/90 px-4 py-3 text-center shadow-sm backdrop-blur-sm"
            >
              <div
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-500"
              >
                <Phone class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-slate-800">{{ entry.callText }}</p>
                <p class="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-purple-500">
                  {{ entry.durationText }} • {{ formatTime(entry.timestamp) }}
                </p>
              </div>
            </div>
          </div>

          <div
            v-else
            class="flex w-full group"
            :class="entry.message.senderSlot === currentSlot ? 'justify-end' : 'justify-start'"
          >
            <div
              class="flex flex-col gap-1 max-w-[80%] relative"
              :class="entry.message.senderSlot === currentSlot ? 'items-end' : 'items-start'"
            >
              <button
                v-if="entry.message.senderSlot === currentSlot && !entry.message.isDeleted"
                @click.stop="deleteMessage(entry.message.id)"
                class="absolute -left-8 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                title="Delete message"
              >
                <Trash2 class="w-4 h-4" />
              </button>

              <div
                class="chat-bubble p-2.5 shadow-md transition-all duration-200 hover:shadow-lg"
                :class="{
                  'chat-bubble-partner bg-white text-slate-800 rounded-2xl rounded-tl-none border border-slate-200/50':
                    entry.message.senderSlot !== currentSlot,
                  'chat-bubble-me bg-gradient-to-br from-[var(--purple-500)] to-[var(--purple-600)] text-white rounded-2xl rounded-tr-none':
                    entry.message.senderSlot === currentSlot,
                  'opacity-60 italic text-sm': entry.message.isDeleted,
                  'px-2.5 py-2 rounded-xl': currentSettings.bubbleStyle === 'Compact Classic',
                  'backdrop-blur-sm border border-white/40 shadow-lg':
                    currentSettings.bubbleStyle === 'Soft Glass',
                }"
                @click="toggleReactionPicker(entry.message.id)"
              >
                <p
                  v-if="entry.message.text"
                  class="leading-relaxed break-words"
                  :class="{
                    'text-slate-400':
                      entry.message.isDeleted && entry.message.senderSlot !== currentSlot,
                  }"
                  :style="messageTextStyle"
                >
                  {{ entry.message.text }}
                </p>
                <div
                  v-if="entry.message.gifUrl && !entry.message.isDeleted"
                  class="rounded-xl overflow-hidden my-1 border border-black/5"
                >
                  <img
                    :src="entry.message.gifUrl"
                    class="w-full max-h-60 object-cover cursor-pointer"
                    @click.stop="openGif(entry.message.gifUrl)"
                  />
                </div>
                <div
                  class="flex items-center gap-1.5 mt-1 opacity-70"
                  :class="
                    entry.message.senderSlot === currentSlot ? 'justify-end' : 'justify-start'
                  "
                >
                  <span class="text-[10px] uppercase font-bold tracking-tighter">{{
                    formatTime(entry.message.createdAt)
                  }}</span>
                  <template v-if="entry.message.senderSlot === currentSlot">
                    <Check class="w-3.5 h-3.5" />
                  </template>
                </div>
              </div>

              <div
                v-if="getMessageReactionChips(entry.message.id).length"
                class="flex flex-wrap items-center gap-1"
                :class="entry.message.senderSlot === currentSlot ? 'justify-end' : 'justify-start'"
              >
                <button
                  v-for="chip in getMessageReactionChips(entry.message.id)"
                  :key="`${entry.message.id.toString()}-${chip.emoji}`"
                  class="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition"
                  :class="
                    chip.mine
                      ? 'border-[var(--purple-400)] bg-[var(--purple-50)] text-[var(--purple-700)]'
                      : 'border-slate-200 bg-white/90 text-slate-600'
                  "
                  @click.stop="setMessageReaction(entry.message.id, chip.emoji)"
                >
                  <span>{{ chip.emoji }}</span>
                </button>
              </div>

              <div
                v-if="
                  activeReactionMessageId === entry.message.id.toString() &&
                  !entry.message.isDeleted
                "
                class="mt-1 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2 py-1 shadow-md backdrop-blur-sm"
                :class="entry.message.senderSlot === currentSlot ? 'self-end' : 'self-start'"
              >
                <button
                  v-for="emoji in reactionEmojiOptions"
                  :key="`${entry.message.id.toString()}-picker-${emoji}`"
                  class="rounded-full p-1 text-base leading-none transition hover:bg-slate-100"
                  @click.stop="setMessageReaction(entry.message.id, emoji)"
                >
                  {{ emoji }}
                </button>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>

    <button
      v-if="showScrollToBottomButton"
      class="absolute bottom-24 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[var(--purple-600)] px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-[var(--purple-900)]/30 transition hover:bg-[var(--purple-700)]"
      @click="jumpToBottom"
    >
      <ChevronDown class="h-4 w-4" />
      <span>{{ unseenBottomEventCount }}</span>
    </button>

    <!-- Input Bar -->
    <footer
      class="z-10 flex shrink-0 items-end gap-2 border-t border-slate-200/60 bg-white/75 px-3 py-2.5 backdrop-blur-sm"
    >
      <!-- Hidden File Inputs -->
      <input
        type="file"
        ref="imageInput"
        class="hidden"
        accept="image/*"
        @change="handleFileSelect($event, 'image')"
      />
      <input
        type="file"
        ref="videoInput"
        class="hidden"
        accept="video/*"
        @change="handleFileSelect($event, 'video')"
      />
      <input
        type="file"
        ref="documentInput"
        class="hidden"
        accept=".pdf,.doc,.docx,.txt"
        @change="handleFileSelect($event, 'document')"
      />

      <button
        class="mb-0.5 p-2 text-slate-400 transition-colors hover:text-[var(--purple-500)]"
        @click="focusInput"
      >
        <Smile class="w-5 h-5" />
      </button>
      <div class="relative flex-1">
        <div
          ref="messageInput"
          contenteditable="true"
          @keydown="handleKeyDown"
          @input="handleInput"
          @focus="onInputFocus"
          @blur="onInputBlur"
          class="w-full min-h-[38px] max-h-[96px] overflow-y-auto whitespace-pre-wrap break-words rounded-2xl border-none bg-slate-100 px-4 py-2 text-base text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-[var(--purple-500)]/50"
          style="font-size: 16px; -webkit-text-size-adjust: 100%"
          :class="{ 'ring-2 ring-[var(--purple-500)]/50': isFocused }"
          data-placeholder="Type a message..."
        ></div>
        <button
          class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 p-1 hover:text-[var(--purple-500)] transition-colors"
          @click="toggleAttachmentModal"
        >
          <Paperclip class="w-4 h-4" />
        </button>
      </div>
      <button
        @click="sendTextMessage"
        :disabled="!messageDraft.trim()"
        class="mb-0.5 flex size-10 items-center justify-center rounded-full bg-[var(--purple-500)] text-white shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:active:scale-100"
      >
        <Send class="w-4 h-4" />
      </button>
    </footer>

    <!-- Attachment Modal -->
    <AttachmentModal v-model="showAttachmentModal" @select="onAttachmentSelect" />

    <!-- GIF Picker -->
    <div v-if="showGifPicker" class="bg-white border-t border-slate-200 p-3 shadow-inner">
      <div class="flex items-center justify-between mb-2 px-1">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Giphy Search</span>
        <button @click="showGifPicker = false" class="text-slate-400 hover:text-slate-600">
          <X class="w-4 h-4" />
        </button>
      </div>
      <GifPicker
        :search-term="searchTerm"
        :results="results"
        :is-searching="isSearching"
        :error="error"
        @update:search-term="searchTerm = $event"
        @search="search(searchTerm)"
        @clear="clearResults()"
        @send="onGifSend"
        @open="openGif"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-nocheck
import { ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue';
import { useTable, useReducer } from 'spacetimedb/vue';
import { tables, reducers } from '../module_bindings';
import GifPicker from '../components/chat/GifPicker.vue';
import AttachmentModal from '../components/chat/AttachmentModal.vue';
import IncomingCallScreen from '../components/calls/IncomingCallScreen.vue';
import SettingsScreen from '../components/screens/SettingsScreen.vue';
import VideoCallView from './VideoCall.vue';
import VoiceCallView from './VoiceCall.vue';
import { useGiphy } from '../composables/useGiphy';
import { useStreamVideo } from '../composables/useStreamVideo';
import { useNotifications } from '../composables/useNotifications';
import { useAppHaptics } from '../composables/useAppHaptics';
import { getWallpaperById } from '../utils/wallpapers';
import Image2 from '../assets/img/Image2.webp';
import {
  ArrowLeft,
  Phone,
  PhoneIncoming,
  PhoneOff,
  PhoneMissed,
  Video,
  MoreVertical,
  ChevronDown,
  Smile,
  Paperclip,
  Send,
  Check,
  X,
  Trash2,
} from 'lucide-vue-next';

// Props
const props = defineProps<{
  identity: any;
}>();

const emit = defineEmits<{
  back: [];
  loggedOut: [];
}>();

// Get current identity
const identity = computed(() => props.identity);

// Get current session
const currentSession = computed(() =>
  chatSessions.value.find(
    (session: any) => session.sender.toHexString() === identity.value?.toHexString()
  )
);

// Current slot from session
const currentSlot = computed(() => currentSession.value?.accountSlot || 1);
const partnerSlot = computed(() => (currentSlot.value === 1 ? 2 : 1));

const useOptionalTable = (tableAccessor: unknown) => {
  if (tableAccessor) {
    return useTable(tableAccessor as any);
  }

  return [ref<any[]>([])];
};

const useOptionalReducer = (reducerAccessor: unknown) => {
  if (reducerAccessor) {
    return useReducer(reducerAccessor as any);
  }

  return async (_payload?: any) => undefined;
};

// Subscribe to tables
const [messages] = useTable(tables.message);
const [chatAccounts] = useTable(tables.chatAccount);
const [chatSessions] = useTable(tables.chatSession);
const [typingStates] = useTable(tables.typingState);
const [presenceStates] = useTable(tables.presence);
const [messageReactions] = useTable(tables.messageReaction);
const [chatPreferences] = useOptionalTable((tables as any).chatPreference);
const [sharedWallpaperRows] = useTable(tables.sharedWallpaper);
const [callHistoryRows] = useTable(tables.callHistory);

const now = ref(Date.now());
let nowInterval: number | null = null;
const callJoinedAtMs = ref<number | null>(null);
const callElapsedSeconds = ref(0);
let callTimerInterval: number | null = null;

// Create reducer functions
const sendMessageReducer = useReducer(reducers.sendMessage);
const setTypingReducer = useReducer(reducers.setTyping);
const clearTypingReducer = useReducer(reducers.clearTyping);
const deleteMessageReducer = useOptionalReducer((reducers as any).deleteMessage);
const setMessageReactionReducer = useReducer(reducers.setMessageReaction);
const updateProfileReducer = useOptionalReducer((reducers as any).updateProfile);
const updateSettingsReducer = useOptionalReducer((reducers as any).updateSettings);
const updateSharedWallpaperReducer = useReducer(reducers.updateSharedWallpaper);
const logoutReducer = useReducer(reducers.logout);
const logCallStartedReducer = useReducer(reducers.logCallStarted);
const logCallEndedReducer = useReducer(reducers.logCallEnded);
const logCallCanceledReducer = useReducer(reducers.logCallCanceled);
const logMissedCallReducer = useReducer(reducers.logMissedCall);

const localVideoRef = ref<HTMLVideoElement | null>(null);
const remoteVideoRef = ref<HTMLVideoElement | null>(null);
const remoteAudioRef = ref<HTMLAudioElement | null>(null);
const stream = useStreamVideo(localVideoRef, remoteVideoRef, remoteAudioRef);
const {
  notify,
  permission: notificationPermission,
  requestPermission: requestNotificationPermission,
} = useNotifications();
const haptics = useAppHaptics();
const activeOutgoingCallKind = ref<'voice' | 'video' | null>(null);
const callWasAnswered = ref(false);
const callDeclinedByPartner = ref(false);
const isAcceptingIncomingCall = ref(false);
const lastStableCallMode = ref<'voice' | 'video'>('voice');
const lastHandledRemoteEndedCallId = ref<string | null>(null);
const seenMessageIds = ref<Set<string>>(new Set());
const lastIncomingCallNotifiedKey = ref('');
const lastCallEventNotifiedKey = ref('');
const TYPING_IDLE_TIMEOUT_MS = 1200;
let typingIdleTimer: ReturnType<typeof setTimeout> | null = null;
const isAtChatBottom = ref(true);
const isPinnedToLatest = ref(true);
const unseenBottomEventCount = ref(0);
const lastTimelineToken = ref('');
const activeReactionMessageId = ref<string | null>(null);
const reactionEmojiOptions = ['❤️', '👍', '😂', '😮', '😢', '🔥'];
const optimisticMyReactionByMessage = ref<Map<string, string | undefined>>(new Map());

// Toast for call unavailability
const callToast = ref<{ message: string; type: 'unavailable' | 'missed' | 'declined' } | null>(
  null
);
let callToastTimer: ReturnType<typeof setTimeout> | null = null;
const showCallToast = (
  message: string,
  type: 'unavailable' | 'missed' | 'declined' = 'unavailable'
) => {
  if (callToastTimer) clearTimeout(callToastTimer);
  callToast.value = { message, type };
  callToastTimer = setTimeout(() => {
    callToast.value = null;
  }, 3500);
};

const scrollToBottom = (behavior: ScrollBehavior = 'auto') => {
  if (chatContainer.value) {
    chatContainer.value.scrollTo({
      top: chatContainer.value.scrollHeight,
      behavior,
    });
  }
};

const isNearChatBottom = () => {
  if (!chatContainer.value) {
    return true;
  }

  const distanceToBottom =
    chatContainer.value.scrollHeight -
    (chatContainer.value.scrollTop + chatContainer.value.clientHeight);

  return distanceToBottom <= 96;
};

const handleChatScroll = () => {
  const nearBottom = isNearChatBottom();
  isAtChatBottom.value = nearBottom;
  if (nearBottom) {
    isPinnedToLatest.value = true;
    unseenBottomEventCount.value = 0;
    return;
  }

  isPinnedToLatest.value = false;
};

const jumpToBottom = () => {
  haptics.light();
  unseenBottomEventCount.value = 0;
  isAtChatBottom.value = true;
  isPinnedToLatest.value = true;
  scrollToBottom('smooth');
};

const timelineEventToken = computed(() =>
  conversationTimelineWithDividers.value.map((entry) => entry.key).join('|')
);

const showScrollToBottomButton = computed(
  () => !isAtChatBottom.value && unseenBottomEventCount.value > 0
);

const goBack = () => {
  emit('back');
};

const ensureStreamConnected = async () => {
  const slot = currentSession.value?.accountSlot;
  if (slot !== 1 && slot !== 2) {
    throw new Error('You must be logged in to place a call.');
  }

  if (stream.isConnected.value) {
    return;
  }

  await stream.connectForSlot(slot, currentAccount.value?.name || '');
};

const handleLogout = async () => {
  try {
    await logoutReducer();
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    showSettings.value = false;
    emit('loggedOut');
  }
};

const startVideoCall = () => {
  void (async () => {
    haptics.medium();
    const slot = currentSlot.value;
    console.log(`[CALL][slot${slot}] startVideoCall — begin`);
    try {
      await ensureStreamConnected();
      console.log(
        `[CALL][slot${slot}] startVideoCall — stream connected, partnerOnline=${isPartnerOnline.value}`
      );
      if (!isPartnerOnline.value) {
        console.warn(`[CALL][slot${slot}] startVideoCall — partner offline, logging missed call`);
        await logMissedCallReducer({ kind: 'video' });
        showCallToast(`${partnerName.value} is offline. Marked as missed call.`, 'missed');
        haptics.warning();
        activeOutgoingCallKind.value = null;
        return;
      }
      await stream.startVideoCall();
      console.log(`[CALL][slot${slot}] startVideoCall — Stream call started, logging to DB`);
      await logCallStartedReducer({ kind: 'video' });
      haptics.success();
      console.log(`[CALL][slot${slot}] startVideoCall — DB logged, activeOutgoingCallKind=video`);
      activeOutgoingCallKind.value = 'video';
    } catch (error) {
      console.error(`[CALL][slot${slot}] startVideoCall — ERROR:`, error);
      haptics.error();
      showCallToast(
        error instanceof Error ? error.message : 'Unable to start video call right now.',
        'unavailable'
      );
    }
  })();
};

const startVoiceCall = () => {
  void (async () => {
    haptics.medium();
    const slot = currentSlot.value;
    console.log(`[CALL][slot${slot}] startVoiceCall — begin`);
    try {
      await ensureStreamConnected();
      console.log(
        `[CALL][slot${slot}] startVoiceCall — stream connected, partnerOnline=${isPartnerOnline.value}`
      );
      if (!isPartnerOnline.value) {
        console.warn(`[CALL][slot${slot}] startVoiceCall — partner offline, logging missed call`);
        await logMissedCallReducer({ kind: 'voice' });
        showCallToast(`${partnerName.value} is offline. Marked as missed call.`, 'missed');
        haptics.warning();
        activeOutgoingCallKind.value = null;
        return;
      }
      await stream.startVoiceCall();
      console.log(`[CALL][slot${slot}] startVoiceCall — Stream call started, logging to DB`);
      await logCallStartedReducer({ kind: 'voice' });
      haptics.success();
      console.log(`[CALL][slot${slot}] startVoiceCall — DB logged, activeOutgoingCallKind=voice`);
      activeOutgoingCallKind.value = 'voice';
    } catch (error) {
      console.error(`[CALL][slot${slot}] startVoiceCall — ERROR:`, error);
      haptics.error();
      showCallToast(
        error instanceof Error ? error.message : 'Unable to start voice call right now.',
        'unavailable'
      );
    }
  })();
};

// Attachment and GIF pickers
const showAttachmentModal = ref(false);
const showGifPicker = ref(false);
const showSettings = ref(false);
const searchTerm = ref('');
const { results, isSearching, error, search, clearResults } = useGiphy();

// Input state
const isFocused = ref(false);
const profileSavePending = ref(false);
const profileSaveError = ref('');
const settingsSavePending = ref(false);
const settingsSaveError = ref('');
const wallpaperSavePending = ref(false);
const wallpaperSaveError = ref('');

// Filter messages for current conversation
const conversationMessages = computed(() =>
  messages.value
    .filter(
      (msg: any) =>
        (msg.senderSlot === currentSlot.value && msg.recipientSlot === partnerSlot.value) ||
        (msg.senderSlot === partnerSlot.value && msg.recipientSlot === currentSlot.value)
    )
    .sort((a: any, b: any) => {
      if (a.createdAt.microsSinceUnixEpoch === b.createdAt.microsSinceUnixEpoch) {
        return a.id < b.id ? -1 : 1;
      }

      return a.createdAt.microsSinceUnixEpoch < b.createdAt.microsSinceUnixEpoch ? -1 : 1;
    })
);

const conversationMessageIds = computed(
  () => new Set(conversationMessages.value.map((message: any) => message.id.toString()))
);

const myReactionByMessage = computed(() => {
  const reactions = new Map<string, string>();

  for (const row of messageReactions.value as any[]) {
    const key = row.messageId.toString();
    if (!conversationMessageIds.value.has(key)) {
      continue;
    }
    if (row.reactorSlot !== currentSlot.value) {
      continue;
    }

    reactions.set(key, row.emoji);
  }

  for (const [messageKey, emoji] of optimisticMyReactionByMessage.value.entries()) {
    if (!conversationMessageIds.value.has(messageKey)) {
      continue;
    }

    if (emoji === undefined) {
      reactions.delete(messageKey);
      continue;
    }

    reactions.set(messageKey, emoji);
  }

  return reactions;
});

const messageReactionChipsByMessage = computed(() => {
  const grouped = new Map<string, Map<string, { emoji: string; count: number; mine: boolean }>>();

  for (const row of messageReactions.value as any[]) {
    const messageKey = row.messageId.toString();
    if (!conversationMessageIds.value.has(messageKey)) {
      continue;
    }

    // If this message has an optimistic override, ignore the stale server copy for my own reaction.
    if (
      optimisticMyReactionByMessage.value.has(messageKey) &&
      row.reactorSlot === currentSlot.value
    ) {
      continue;
    }

    let emojiGroup = grouped.get(messageKey);
    if (!emojiGroup) {
      emojiGroup = new Map();
      grouped.set(messageKey, emojiGroup);
    }

    const existing = emojiGroup.get(row.emoji);
    if (existing) {
      existing.count += 1;
      if (row.reactorSlot === currentSlot.value) {
        existing.mine = true;
      }
      continue;
    }

    emojiGroup.set(row.emoji, {
      emoji: row.emoji,
      count: 1,
      mine: row.reactorSlot === currentSlot.value,
    });
  }

  for (const [messageKey, emoji] of optimisticMyReactionByMessage.value.entries()) {
    if (!conversationMessageIds.value.has(messageKey) || emoji === undefined) {
      continue;
    }

    let emojiGroup = grouped.get(messageKey);
    if (!emojiGroup) {
      emojiGroup = new Map();
      grouped.set(messageKey, emojiGroup);
    }

    const existing = emojiGroup.get(emoji);
    if (existing) {
      existing.count += 1;
      existing.mine = true;
      continue;
    }

    emojiGroup.set(emoji, {
      emoji,
      count: 1,
      mine: true,
    });
  }

  const chips = new Map<string, Array<{ emoji: string; count: number; mine: boolean }>>();
  for (const [messageKey, emojiGroup] of grouped.entries()) {
    chips.set(
      messageKey,
      [...emojiGroup.values()].sort((left, right) => {
        if (left.count === right.count) {
          return left.emoji < right.emoji ? -1 : 1;
        }

        return right.count - left.count;
      })
    );
  }

  return chips;
});

const getMessageReactionChips = (messageId: bigint) => {
  return messageReactionChipsByMessage.value.get(messageId.toString()) || [];
};

const toggleReactionPicker = (messageId: bigint) => {
  const key = messageId.toString();
  activeReactionMessageId.value = activeReactionMessageId.value === key ? null : key;
};

const setMessageReaction = (messageId: bigint, emoji: string) => {
  const key = messageId.toString();
  const currentEmoji = myReactionByMessage.value.get(key);
  const nextEmoji = currentEmoji === emoji ? undefined : emoji;
  activeReactionMessageId.value = null;

  const optimisticReactions = new Map(optimisticMyReactionByMessage.value);
  optimisticReactions.set(key, nextEmoji);
  optimisticMyReactionByMessage.value = optimisticReactions;

  const clearOptimisticOverride = () => {
    const nextOptimistic = new Map(optimisticMyReactionByMessage.value);
    nextOptimistic.delete(key);
    optimisticMyReactionByMessage.value = nextOptimistic;
  };

  void setMessageReactionReducer({ messageId, emoji: nextEmoji })
    .then(() => {
      clearOptimisticOverride();
    })
    .catch((error) => {
      clearOptimisticOverride();
      console.error('Set message reaction error:', error);
    });
};

const formatDateKey = (timestamp: any): string => {
  const date = new Date(Number(timestamp.microsSinceUnixEpoch / 1000n));
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDateLabel = (timestamp: any, nowInput: number): string => {
  const date = new Date(Number(timestamp.microsSinceUnixEpoch / 1000n));
  const nowDate = new Date(nowInput);

  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const startOfToday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const dayDifference = Math.round(
    (startOfToday.getTime() - startOfDate.getTime()) / millisecondsPerDay
  );

  if (dayDifference === 0) {
    return 'Today';
  }

  if (dayDifference === 1) {
    return 'Yesterday';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
};

const dateDividerClass = computed(() => {
  if (currentSettings.value.dateDividerStyle === 'Strong Label') {
    return 'bg-slate-900 text-white px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide shadow';
  }

  if (currentSettings.value.dateDividerStyle === 'Outline Pill') {
    return 'bg-transparent border border-slate-300 text-slate-600 px-3 py-1 rounded-full text-[11px] font-semibold';
  }

  return 'bg-white/80 px-3 py-1 rounded-lg text-[11px] font-semibold text-slate-500 uppercase tracking-wider shadow-sm';
});

const messageTextStyle = computed(() => ({
  fontSize: `${currentSettings.value.chatFontSize}px`,
}));

const activeCallTimelineEntries = computed(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.status === 'active' && !row.endedAt;
    })
    .map((row: any) => ({
      key: `active-call-${row.id.toString()}`,
      type: 'active-call' as const,
      timestamp: row.startedAt,
      callText:
        row.callerSlot === currentSlot.value
          ? `You started a ${row.kind} call with ${partnerName.value}`
          : `${partnerName.value} is calling you (${row.kind})`,
    }))
);

const missedCallTimelineEntries = computed(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.status === 'missed';
    })
    .map((row: any) => ({
      key: `missed-call-${row.id.toString()}`,
      type: 'missed-call' as const,
      timestamp: row.startedAt,
      callText:
        row.callerSlot === currentSlot.value
          ? `${partnerName.value} missed your ${row.kind} call`
          : `Missed ${row.kind} call from ${partnerName.value}`,
    }))
);

const declinedCallTimelineEntries = computed(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.status === 'declined';
    })
    .map((row: any) => ({
      key: `declined-call-${row.id.toString()}`,
      type: 'declined-call' as const,
      timestamp: row.startedAt,
      callText:
        row.callerSlot === currentSlot.value
          ? `${partnerName.value} declined your ${row.kind} call`
          : `You declined ${partnerName.value}'s ${row.kind} call`,
    }))
);

const canceledCallTimelineEntries = computed(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.status === 'canceled';
    })
    .map((row: any) => ({
      key: `canceled-call-${row.id.toString()}`,
      type: 'canceled-call' as const,
      timestamp: row.startedAt,
      callText:
        row.callerSlot === currentSlot.value
          ? `You canceled your ${row.kind} call`
          : `${partnerName.value} canceled the ${row.kind} call`,
    }))
);

const completedCallTimelineEntries = computed(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.status === 'completed' && row.endedAt;
    })
    .map((row: any) => ({
      key: `completed-call-${row.id.toString()}`,
      type: 'completed-call' as const,
      timestamp: row.endedAt ?? row.startedAt,
      callText:
        row.callerSlot === currentSlot.value
          ? `You ended a ${row.kind} call with ${partnerName.value}`
          : `${partnerName.value} ended a ${row.kind} call`,
      durationText: `Duration ${formatCallDuration(row.startedAt, row.endedAt)}`,
    }))
);

const conversationTimelineWithDividers = computed(() => {
  let previousDateKey = '';

  const timeline = [
    ...conversationMessages.value.map((message: any) => ({
      key: `message-${message.id.toString()}`,
      type: 'message' as const,
      timestamp: message.createdAt,
      message,
    })),
    ...missedCallTimelineEntries.value,
    ...declinedCallTimelineEntries.value,
    ...canceledCallTimelineEntries.value,
    ...completedCallTimelineEntries.value,
    ...activeCallTimelineEntries.value,
  ].sort((left, right) => {
    if (left.timestamp.microsSinceUnixEpoch === right.timestamp.microsSinceUnixEpoch) {
      return left.key < right.key ? -1 : 1;
    }

    return left.timestamp.microsSinceUnixEpoch < right.timestamp.microsSinceUnixEpoch ? -1 : 1;
  });

  return timeline.map((entry) => {
    const currentDateKey = formatDateKey(entry.timestamp);
    const showDateDivider = currentDateKey !== previousDateKey;
    previousDateKey = currentDateKey;

    return {
      ...entry,
      showDateDivider,
      dayLabel: formatDateLabel(entry.timestamp, now.value),
    };
  });
});

// Partner info
const currentAccount = computed(() =>
  chatAccounts.value.find((acc: any) => acc.slot === currentSlot.value)
);

const currentPreference = computed(() =>
  chatPreferences.value.find((row: any) => row.slot === currentSlot.value)
);

const chatAppearance = computed(() => sharedWallpaperRows.value[0]);

const currentSettings = computed<{
  partnerNickname: string;
  anniversaryDate: string;
  quietHoursStart: string;
  quietHoursEnd: string;
  messageAlerts: boolean;
  callAlerts: boolean;
  missedCallReminders: boolean;
  notificationSound: string;
  bubbleStyle: string;
  timeFormat: '24h' | '12h';
  dateDividerStyle: string;
  chatFontSize: number;
  selectedMood: string;
  autoMoodSchedule: boolean;
}>(() => ({
  partnerNickname: currentPreference.value?.partnerNickname || fallbackPartnerNickname.value || '',
  anniversaryDate: currentPreference.value?.anniversaryDate || '',
  quietHoursStart: currentPreference.value?.quietHoursStart || '22:00',
  quietHoursEnd: currentPreference.value?.quietHoursEnd || '07:00',
  messageAlerts: currentPreference.value?.messageAlerts ?? true,
  callAlerts: currentPreference.value?.callAlerts ?? true,
  missedCallReminders: currentPreference.value?.missedCallReminders ?? true,
  notificationSound: currentPreference.value?.notificationSound || 'Soft Chime',
  bubbleStyle: currentPreference.value?.bubbleStyle || 'Rounded Modern',
  timeFormat: currentPreference.value?.timeFormat === '12h' ? '12h' : '24h',
  dateDividerStyle: currentPreference.value?.dateDividerStyle || 'Minimal Chip',
  chatFontSize: Number(currentPreference.value?.chatFontSize ?? 15),
  selectedMood: currentPreference.value?.selectedMood || 'Romantic',
  autoMoodSchedule: currentPreference.value?.autoMoodSchedule ?? false,
}));

const LOCAL_PARTNER_NICKNAME_KEY = 'dace.partner.nickname';
const fallbackPartnerNickname = ref('');

const getPartnerNicknameStorageKey = (slot?: number) => {
  if (slot === 1 || slot === 2) {
    return `${LOCAL_PARTNER_NICKNAME_KEY}.slot${slot}`;
  }

  return LOCAL_PARTNER_NICKNAME_KEY;
};

const applyStoredPartnerNickname = (slot?: number) => {
  if (typeof window === 'undefined') {
    return;
  }

  const slotKey = getPartnerNicknameStorageKey(slot);
  const storedNickname = window.localStorage.getItem(slotKey);

  if (storedNickname !== null) {
    fallbackPartnerNickname.value = storedNickname;
    return;
  }

  const legacyNickname = window.localStorage.getItem(LOCAL_PARTNER_NICKNAME_KEY);
  if (legacyNickname !== null) {
    fallbackPartnerNickname.value = legacyNickname;
  }
};

const persistPartnerNicknameLocally = (nickname: string) => {
  fallbackPartnerNickname.value = nickname;

  if (typeof window === 'undefined') {
    return;
  }

  const slotKey = getPartnerNicknameStorageKey(currentSession.value?.accountSlot);
  window.localStorage.setItem(slotKey, nickname);

  // Keep legacy key for backwards compatibility.
  window.localStorage.setItem(LOCAL_PARTNER_NICKNAME_KEY, nickname);
};

const currentWallpaperId = computed(
  () => chatAppearance.value?.wallpaperId || fallbackWallpaperId.value || 'image-2'
);
const currentWallpaperContrast = computed(() =>
  Number(chatAppearance.value?.wallpaperContrast ?? fallbackWallpaperContrast.value ?? 68)
);
const currentWallpaper = computed(() => getWallpaperById(currentWallpaperId.value));
const chatWallpaperImageStyle = computed(() => ({
  backgroundImage: `url(${currentWallpaper.value.thumbnail})`,
  filter: `contrast(${55 + currentWallpaperContrast.value * 0.7}%) saturate(${65 + currentWallpaperContrast.value * 0.55}%) brightness(${104 - currentWallpaperContrast.value * 0.1}%)`,
}));
const chatWallpaperOverlayStyle = computed(() => ({
  opacity: String(0.78 - currentWallpaperContrast.value * 0.0042),
}));
const LOCAL_WALLPAPER_ID_KEY = 'dace.wallpaper.id';
const LOCAL_WALLPAPER_CONTRAST_KEY = 'dace.wallpaper.contrast';
const fallbackWallpaperId = ref('image-2');
const fallbackWallpaperContrast = ref(68);

const getWallpaperStorageKeys = (slot?: number) => {
  if (slot === 1 || slot === 2) {
    return {
      idKey: `${LOCAL_WALLPAPER_ID_KEY}.slot${slot}`,
      contrastKey: `${LOCAL_WALLPAPER_CONTRAST_KEY}.slot${slot}`,
    };
  }

  return {
    idKey: LOCAL_WALLPAPER_ID_KEY,
    contrastKey: LOCAL_WALLPAPER_CONTRAST_KEY,
  };
};

const applyStoredWallpaper = (slot?: number) => {
  if (typeof window === 'undefined') {
    return;
  }

  const { idKey, contrastKey } = getWallpaperStorageKeys(slot);
  const storedWallpaperId =
    window.localStorage.getItem(idKey) || window.localStorage.getItem(LOCAL_WALLPAPER_ID_KEY);
  const storedWallpaperContrast =
    window.localStorage.getItem(contrastKey) ||
    window.localStorage.getItem(LOCAL_WALLPAPER_CONTRAST_KEY);

  if (storedWallpaperId) {
    fallbackWallpaperId.value = storedWallpaperId;
  }

  if (storedWallpaperContrast) {
    const parsedContrast = Number(storedWallpaperContrast);
    if (Number.isFinite(parsedContrast)) {
      fallbackWallpaperContrast.value = Math.max(0, Math.min(100, Math.round(parsedContrast)));
    }
  }
};

const partnerAccount = computed(() =>
  chatAccounts.value.find((acc: any) => acc.slot === partnerSlot.value)
);

const formatCallHistoryTime = (timestamp: any): string => {
  const date = new Date(Number(timestamp.microsSinceUnixEpoch / 1000n));
  const nowDate = new Date(now.value);
  const startOfToday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
  const startOfCallDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayDifference = Math.round(
    (startOfToday.getTime() - startOfCallDay.getTime()) / (24 * 60 * 60 * 1000)
  );

  const timeLabel = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (dayDifference === 0) {
    return `Today, ${timeLabel}`;
  }

  if (dayDifference === 1) {
    return `Yesterday, ${timeLabel}`;
  }

  return `${date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === nowDate.getFullYear() ? undefined : 'numeric',
  })}, ${timeLabel}`;
};

const formatCallDuration = (startedAt: any, endedAt?: any): string => {
  if (!endedAt) {
    return 'In progress';
  }

  const diffSeconds = Math.max(
    0,
    Math.round(Number(endedAt.microsSinceUnixEpoch - startedAt.microsSinceUnixEpoch) / 1_000_000)
  );
  const minutes = Math.floor(diffSeconds / 60);
  const seconds = diffSeconds % 60;

  if (minutes === 0) {
    return `${seconds}s`;
  }

  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
};

const recentCallHistory = computed<
  Array<{
    id: string;
    direction: 'incoming' | 'outgoing';
    label: string;
    when: string;
    detail: string;
    status: 'active' | 'completed' | 'missed' | 'declined' | 'canceled';
  }>
>(() =>
  callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair;
    })
    .slice()
    .sort((left: any, right: any) => {
      if (left.startedAt.microsSinceUnixEpoch === right.startedAt.microsSinceUnixEpoch) {
        return left.id < right.id ? 1 : -1;
      }

      return left.startedAt.microsSinceUnixEpoch > right.startedAt.microsSinceUnixEpoch ? -1 : 1;
    })
    .slice(0, 8)
    .map((row: any) => {
      const status: 'active' | 'completed' | 'missed' | 'declined' | 'canceled' =
        row.status || 'completed';
      let detail: string;
      if (status === 'missed') {
        detail = 'Missed';
      } else if (status === 'declined') {
        detail = 'Declined';
      } else if (status === 'canceled') {
        detail = 'Canceled';
      } else if (status === 'active') {
        detail = 'Live now';
      } else {
        detail = row.endedAt
          ? `Ended • ${formatCallDuration(row.startedAt, row.endedAt)}`
          : 'Live now';
      }
      return {
        id: row.id.toString(),
        direction: (row.callerSlot === currentSlot.value ? 'outgoing' : 'incoming') as
          | 'incoming'
          | 'outgoing',
        label: `${row.kind === 'video' ? 'Video' : 'Voice'} call`,
        when: formatCallHistoryTime(row.startedAt),
        detail,
        status,
      };
    })
);

const partnerTypingState = computed(() =>
  typingStates.value.find(
    (ts: any) => ts.slot === partnerSlot.value && ts.targetSlot === currentSlot.value
  )
);

const isPartnerTyping = computed(() => partnerTypingState.value?.isTyping || false);

const partnerPresence = computed(() =>
  presenceStates.value.find((p: any) => p.slot === partnerSlot.value)
);

const isPartnerOnline = computed(() => partnerPresence.value?.online || false);

const partnerName = computed(() => {
  const nickname = currentSettings.value.partnerNickname.trim();
  if (nickname) {
    return nickname;
  }

  return partnerAccount.value?.name || 'Partner';
});
const partnerStatusMessage = computed(() => (partnerAccount.value?.statusMessage || '').trim());

const isIncomingCallScreenVisible = computed(() => stream.phase.value === 'ringing-incoming');

const isCallOverlayVisible = computed(() => {
  if (callDeclinedByPartner.value) return false;
  const phase = stream.phase.value;
  return (
    phase === 'starting' ||
    phase === 'ringing-outgoing' ||
    phase === 'joining' ||
    phase === 'joined' ||
    phase === 'leaving'
  );
});

watch(
  () => stream.currentMode.value,
  (mode) => {
    if (mode === 'voice' || mode === 'video') {
      lastStableCallMode.value = mode;
    }
  },
  { immediate: true }
);

const activeCallMode = computed<'voice' | 'video'>(() => lastStableCallMode.value);

const callTimerLabel = computed(() => {
  const total = Math.max(0, callElapsedSeconds.value);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
});

const callStatusLabel = computed(() => {
  const phase = stream.phase.value;

  if (phase === 'ringing-incoming') return 'Incoming call';
  if (phase === 'ringing-outgoing') return 'Ringing...';
  if (phase === 'joining') return 'Joining call...';
  if (phase === 'starting') return 'Starting call...';
  if (phase === 'leaving') return 'Ending call...';
  if (phase === 'joined')
    return activeCallMode.value === 'video' ? 'Video call live' : 'Voice call live';

  return 'Call';
});

const finalizeLoggedOutgoingCall = async () => {
  const slot = currentSlot.value;
  if (!activeOutgoingCallKind.value) {
    console.log(
      `[CALL][slot${slot}] finalizeLoggedOutgoingCall — skipped (no activeOutgoingCallKind)`
    );
    return;
  }

  console.log(
    `[CALL][slot${slot}] finalizeLoggedOutgoingCall — logging ENDED to DB kind=${activeOutgoingCallKind.value}`
  );
  try {
    await logCallEndedReducer({ kind: activeOutgoingCallKind.value });
    console.log(`[CALL][slot${slot}] finalizeLoggedOutgoingCall — DB logged`);
  } catch (error) {
    console.error(`[CALL][slot${slot}] finalizeLoggedOutgoingCall — ERROR:`, error);
  } finally {
    activeOutgoingCallKind.value = null;
  }
};

const bindLocalVideo = (element: HTMLVideoElement | null) => {
  localVideoRef.value = element;
};

const bindRemoteVideo = (element: HTMLVideoElement | null) => {
  remoteVideoRef.value = element;
};

const bindRemoteAudio = (element: HTMLAudioElement | null) => {
  remoteAudioRef.value = element;
};

const acceptIncomingCall = async () => {
  const slot = currentSlot.value;
  console.log(
    `[CALL][slot${slot}] acceptIncomingCall — begin phase=${stream.phase.value} locked=${stream.isActionLocked.value}`
  );
  if (
    isAcceptingIncomingCall.value ||
    stream.isActionLocked.value ||
    stream.phase.value !== 'ringing-incoming'
  ) {
    console.warn(`[CALL][slot${slot}] acceptIncomingCall — blocked (locked or wrong phase)`);
    return;
  }

  try {
    isAcceptingIncomingCall.value = true;
    haptics.medium();
    await stream.acceptCall();
    haptics.success();
    console.log(`[CALL][slot${slot}] acceptIncomingCall — done`);
  } catch (error) {
    console.error(`[CALL][slot${slot}] acceptIncomingCall — ERROR:`, error);
    haptics.error();
  } finally {
    isAcceptingIncomingCall.value = false;
  }
};

const rejectCurrentCall = async () => {
  const slot = currentSlot.value;
  console.log(
    `[CALL][slot${slot}] rejectCurrentCall — begin phase=${stream.phase.value} locked=${stream.isActionLocked.value}`
  );
  if (stream.isActionLocked.value) {
    console.warn(`[CALL][slot${slot}] rejectCurrentCall — blocked (action locked)`);
    return;
  }

  const rejectedKind = activeCallMode.value;

  try {
    haptics.warning();
    await stream.rejectCall();
    console.log(
      `[CALL][slot${slot}] rejectCurrentCall — Stream done, logging to DB kind=${rejectedKind}`
    );
    await logMissedCallReducer({ kind: rejectedKind });
    haptics.nudge();
    console.log(`[CALL][slot${slot}] rejectCurrentCall — DB logged`);
  } catch (error) {
    console.error(`[CALL][slot${slot}] rejectCurrentCall — ERROR:`, error);
    haptics.error();
  }
};

const declineIncomingCall = async () => {
  console.log(
    `[CALL][slot${currentSlot.value}] declineIncomingCall — delegating to rejectCurrentCall`
  );
  await rejectCurrentCall();
};

const shouldTreatCurrentCallAsMissed = () => {
  const phase = stream.phase.value;
  return !callWasAnswered.value && (phase === 'ringing-outgoing' || phase === 'ringing-incoming');
};

const getLatestPairCallStatus = (kind: 'voice' | 'video') => {
  const latestRow = callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair && row.kind === kind;
    })
    .sort((left: any, right: any) => {
      if (left.startedAt.microsSinceUnixEpoch === right.startedAt.microsSinceUnixEpoch) {
        return left.id < right.id ? 1 : -1;
      }

      return left.startedAt.microsSinceUnixEpoch > right.startedAt.microsSinceUnixEpoch ? -1 : 1;
    })[0];

  return latestRow?.status as
    | 'active'
    | 'completed'
    | 'missed'
    | 'declined'
    | 'canceled'
    | undefined;
};

const getLatestPairCallRow = () => {
  return callHistoryRows.value
    .filter((row: any) => {
      const isBetweenCurrentPair =
        (row.callerSlot === currentSlot.value && row.recipientSlot === partnerSlot.value) ||
        (row.callerSlot === partnerSlot.value && row.recipientSlot === currentSlot.value);

      return isBetweenCurrentPair;
    })
    .sort((left: any, right: any) => {
      if (left.startedAt.microsSinceUnixEpoch === right.startedAt.microsSinceUnixEpoch) {
        return left.id < right.id ? 1 : -1;
      }

      return left.startedAt.microsSinceUnixEpoch > right.startedAt.microsSinceUnixEpoch ? -1 : 1;
    })[0];
};

const isCallPhaseActive = (phase: string) => {
  return (
    phase === 'starting' ||
    phase === 'ringing-incoming' ||
    phase === 'ringing-outgoing' ||
    phase === 'joining' ||
    phase === 'joined' ||
    phase === 'leaving'
  );
};

const endCurrentCall = async () => {
  const slot = currentSlot.value;
  const callKind = activeOutgoingCallKind.value || activeCallMode.value;

  console.log(`[CALL][slot${slot}] endCurrentCall — begin`, {
    callKind,
    phase: stream.phase.value,
    callWasAnswered: callWasAnswered.value,
    activeOutgoingCallKind: activeOutgoingCallKind.value,
  });

  try {
    haptics.heavy();
    await stream.endCall();
    haptics.nudge();
    console.log(`[CALL][slot${slot}] endCurrentCall — Stream done`);
  } catch (error) {
    console.error(`[CALL][slot${slot}] endCurrentCall — stream.endCall ERROR:`, error);
    haptics.error();
  } finally {
    activeOutgoingCallKind.value = null;
    console.log(`[CALL][slot${slot}] endCurrentCall — logging ENDED to DB kind=${callKind}`);
    void logCallEndedReducer({ kind: callKind }).catch((logError) => {
      console.error(`[CALL][slot${slot}] endCurrentCall — logCallEnded ERROR:`, logError);
    });
  }
};

const toggleMute = async () => {
  try {
    haptics.selection();
    await stream.toggleMute();
  } catch (error) {
    console.error('Toggle mute error:', error);
    haptics.error();
  }
};

const toggleCamera = async () => {
  try {
    haptics.selection();
    await stream.toggleCamera();
  } catch (error) {
    console.error('Toggle camera error:', error);
    haptics.error();
  }
};

const switchCurrentCallToVideo = async () => {
  try {
    await endCurrentCall();
    await stream.startVideoCall();
    await logCallStartedReducer({ kind: 'video' });
    activeOutgoingCallKind.value = 'video';
  } catch (error) {
    console.error('Switch to video call error:', error);
  }
};

const formatLastSeen = (timestamp: any): string => {
  if (!timestamp) {
    return 'Offline';
  }

  const date = new Date(Number(timestamp.microsSinceUnixEpoch / 1000n));
  const nowDate = new Date(now.value);
  const diffMs = nowDate.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const startOfToday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
  const startOfSeenDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayDifference = Math.round(
    (startOfToday.getTime() - startOfSeenDay.getTime()) / (24 * 60 * 60 * 1000)
  );

  if (diffMinutes <= 0) {
    return 'Last seen just now';
  }

  if (diffMinutes < 60) {
    return `Last seen ${diffMinutes}m ago`;
  }

  if (diffHours < 24 && dayDifference === 0) {
    return `Last seen ${diffHours}h ago`;
  }

  if (dayDifference === 1) {
    return `Last seen yesterday ${date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })}`;
  }

  return `Last seen ${date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === nowDate.getFullYear() ? undefined : 'numeric',
  })} ${date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })}`;
};

const partnerActivityLabel = computed(() => {
  if (isPartnerTyping.value) {
    return 'Typing...';
  }

  if (isPartnerOnline.value) {
    return 'Online';
  }

  return formatLastSeen(partnerPresence.value?.lastSeen);
});

const partnerActivityClass = computed(() => {
  if (isPartnerTyping.value) {
    return 'text-[var(--purple-500)] font-bold animate-pulse';
  }

  if (isPartnerOnline.value) {
    return 'text-green-600';
  }

  return 'text-slate-400';
});

const partnerAvatar = computed(() => {
  return Image2;
});

// Message draft
const messageDraft = ref('');
const messageInput = ref<HTMLDivElement>();
const chatContainer = ref<HTMLElement>();

// File Input Refs
const imageInput = ref<HTMLInputElement>();
const videoInput = ref<HTMLInputElement>();
const documentInput = ref<HTMLInputElement>();

const formatTime = (timestamp: any) => {
  const date = new Date(Number(timestamp.microsSinceUnixEpoch / 1000n));
  const hour12 = currentSettings.value.timeFormat === '12h';
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12,
  });
};

const openGif = (gifUrl: string) => {
  window.open(gifUrl, '_blank');
};

const clearTypingState = async () => {
  try {
    await clearTypingReducer();
  } catch (error) {
    console.error('Clear typing error:', error);
  }
};

const resetTypingIdleTimer = () => {
  if (typingIdleTimer !== null) {
    clearTimeout(typingIdleTimer);
  }

  typingIdleTimer = setTimeout(() => {
    void clearTypingState();
  }, TYPING_IDLE_TIMEOUT_MS);
};

const sendTextMessage = async () => {
  if (!messageDraft.value.trim()) {
    await clearTypingState();
    return;
  }

  try {
    await sendMessageReducer({
      text: messageDraft.value,
      kind: 'text',
      gifUrl: undefined,
    });

    // Clear the contenteditable div
    messageDraft.value = '';
    if (messageInput.value) {
      messageInput.value.textContent = '';
    }
    if (typingIdleTimer !== null) {
      clearTimeout(typingIdleTimer);
      typingIdleTimer = null;
    }
    await clearTypingState();

    // Scroll to bottom after sending
    await nextTick();
    scrollToBottom();
  } catch (error) {
    console.error('Send message error:', error);
  }
};

const handleInput = () => {
  if (messageInput.value) {
    messageDraft.value = messageInput.value.textContent || '';
  }

  // Handle typing indicator
  if (messageDraft.value.trim().length > 0) {
    void setTypingReducer();
    resetTypingIdleTimer();
  } else {
    if (typingIdleTimer !== null) {
      clearTimeout(typingIdleTimer);
      typingIdleTimer = null;
    }
    void clearTypingState();
  }
};

const deleteMessage = async (id: bigint) => {
  if (confirm('Are you sure you want to delete this message?')) {
    try {
      haptics.warning();
      await deleteMessageReducer({ messageId: id });
      haptics.nudge();
    } catch (e) {
      console.error('Delete message error:', e);
      haptics.error();
    }
  }
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendTextMessage();
  }
};

const focusInput = () => {
  if (messageInput.value) {
    messageInput.value.focus();
  }
};

const onInputFocus = () => {
  isFocused.value = true;
  activeReactionMessageId.value = null;
  // Close any open pickers when input is focused
  showGifPicker.value = false;
  syncViewportForKeyboard();
  void nextTick(() => {
    scrollToBottom('smooth');
  });
};

const onInputBlur = () => {
  isFocused.value = false;
  if (typingIdleTimer !== null) {
    clearTimeout(typingIdleTimer);
    typingIdleTimer = null;
  }
  void clearTypingState();
  syncViewportForKeyboard();
};

const syncViewportForKeyboard = () => {
  if (typeof window === 'undefined') {
    return;
  }

  if (!window.visualViewport) {
    return;
  }

  // Keep viewport stable and only nudge scroll to keep the composer visible.
  void nextTick(() => {
    if (isFocused.value) {
      scrollToBottom('auto');
    }
  });
};

const openSettings = () => {
  haptics.light();
  profileSaveError.value = '';
  showSettings.value = true;
};

const saveProfile = async (payload: { name: string; statusMessage: string }) => {
  profileSavePending.value = true;
  profileSaveError.value = '';

  try {
    const normalizedPartnerNickname = payload.name.trim();
    const normalizedStatus = payload.statusMessage.trim();
    const currentPartnerNickname = currentSettings.value.partnerNickname.trim();
    const currentStatus = (currentAccount.value?.statusMessage || '').trim();

    const updates: Array<Promise<unknown>> = [];

    if (normalizedPartnerNickname !== currentPartnerNickname) {
      // Persist immediately so nickname survives logout/login even without preference reducers.
      persistPartnerNicknameLocally(normalizedPartnerNickname);
    }

    if (normalizedPartnerNickname !== currentPartnerNickname) {
      updates.push(
        updateSettingsReducer({
          partnerNickname: normalizedPartnerNickname || undefined,
          anniversaryDate: currentSettings.value.anniversaryDate || undefined,
          quietHoursStart: currentSettings.value.quietHoursStart || undefined,
          quietHoursEnd: currentSettings.value.quietHoursEnd || undefined,
          messageAlerts: currentSettings.value.messageAlerts,
          callAlerts: currentSettings.value.callAlerts,
          missedCallReminders: currentSettings.value.missedCallReminders,
          notificationSound: currentSettings.value.notificationSound || undefined,
          bubbleStyle: currentSettings.value.bubbleStyle || undefined,
          timeFormat: currentSettings.value.timeFormat || undefined,
          dateDividerStyle: currentSettings.value.dateDividerStyle || undefined,
          chatFontSize: Math.max(0, Math.min(255, Math.round(currentSettings.value.chatFontSize))),
          selectedMood: currentSettings.value.selectedMood || undefined,
          autoMoodSchedule: currentSettings.value.autoMoodSchedule,
        })
      );
    }

    if (normalizedStatus !== currentStatus) {
      updates.push(
        updateProfileReducer({
          name: undefined,
          statusMessage: normalizedStatus || undefined,
        })
      );
    }

    if (updates.length > 0) {
      await Promise.all(updates);
    }
  } catch (error) {
    profileSaveError.value =
      error instanceof Error ? error.message : 'Failed to save profile. Please try again.';
  } finally {
    profileSavePending.value = false;
  }
};

const saveSettings = async (payload: {
  partnerNickname: string;
  anniversaryDate: string;
  quietHoursStart: string;
  quietHoursEnd: string;
  messageAlerts: boolean;
  callAlerts: boolean;
  missedCallReminders: boolean;
  notificationSound: string;
  bubbleStyle: string;
  timeFormat: '24h' | '12h';
  dateDividerStyle: string;
  chatFontSize: number;
  selectedMood: string;
  autoMoodSchedule: boolean;
}) => {
  settingsSavePending.value = true;
  settingsSaveError.value = '';

  try {
    await updateSettingsReducer({
      partnerNickname: payload.partnerNickname || undefined,
      anniversaryDate: payload.anniversaryDate || undefined,
      quietHoursStart: payload.quietHoursStart,
      quietHoursEnd: payload.quietHoursEnd,
      messageAlerts: payload.messageAlerts,
      callAlerts: payload.callAlerts,
      missedCallReminders: payload.missedCallReminders,
      notificationSound: payload.notificationSound,
      bubbleStyle: payload.bubbleStyle,
      timeFormat: payload.timeFormat,
      dateDividerStyle: payload.dateDividerStyle,
      chatFontSize: Math.max(0, Math.min(255, Math.round(payload.chatFontSize))),
      selectedMood: payload.selectedMood,
      autoMoodSchedule: payload.autoMoodSchedule,
    });
  } catch (error) {
    settingsSaveError.value =
      error instanceof Error ? error.message : 'Failed to save settings. Please try again.';
  } finally {
    settingsSavePending.value = false;
  }
};

const saveWallpaper = async (payload: { wallpaperId: string; wallpaperContrast: number }) => {
  wallpaperSavePending.value = true;
  wallpaperSaveError.value = '';
  const normalizedPayload = {
    wallpaperId: payload.wallpaperId,
    wallpaperContrast: Math.max(0, Math.min(100, Math.round(payload.wallpaperContrast))),
  };

  try {
    await updateSharedWallpaperReducer(normalizedPayload);
  } catch (error) {
    wallpaperSaveError.value =
      error instanceof Error ? error.message : 'Failed to save wallpaper. Please try again.';
  } finally {
    wallpaperSavePending.value = false;
  }
};

const toggleGifPicker = () => {
  showGifPicker.value = !showGifPicker.value;
  activeReactionMessageId.value = null;

  // Blur input when opening GIF picker
  if (showGifPicker.value && messageInput.value) {
    messageInput.value.blur();
  }
};

const toggleAttachmentModal = () => {
  showAttachmentModal.value = !showAttachmentModal.value;
  showGifPicker.value = false;
  activeReactionMessageId.value = null;
};

const onAttachmentSelect = (type: string) => {
  if (type === 'gif') {
    showGifPicker.value = true;
  } else if (type === 'pictures') {
    imageInput.value?.click();
  } else if (type === 'videos') {
    videoInput.value?.click();
  } else if (type === 'document') {
    documentInput.value?.click();
  }
};

const handleFileSelect = (event: Event, type: string) => {
  const target = event.target as HTMLInputElement;
  const files = target.files;
  if (files && files.length > 0) {
    const file = files[0];
    // In a real app, you would upload this to a storage provider (S3, Cloudinary, etc.)
    // and then send the URL via SpacetimeDB. For now, we'll show a preview message.
    alert(
      `Selected ${type}: ${file.name}. \n\nNote: File uploading to SpacetimeDB requires a storage bucket (S3/Cloudinary). This will be hooked up in the next step!`
    );

    // Reset the input so the same file can be selected again
    target.value = '';
  }
};

const onGifSend = async (gifUrl: string) => {
  try {
    await sendMessageReducer({
      text: '',
      kind: 'gif',
      gifUrl: gifUrl,
    });
    showGifPicker.value = false;
    clearResults();
    await clearTypingState();

    // Scroll to bottom after sending
    await nextTick();
    scrollToBottom();
  } catch (error) {
    console.error('Send GIF error:', error);
  }
};

onMounted(() => {
  applyStoredPartnerNickname(currentSession.value?.accountSlot);
  applyStoredWallpaper(currentSession.value?.accountSlot);

  // Seed known message IDs so historical messages don't fire notifications
  for (const msg of messages.value) {
    seenMessageIds.value.add(msg.id.toString());
  }

  // Request notification permission automatically if not yet decided
  if (notificationPermission.value === 'default') {
    void requestNotificationPermission();
  }

  syncViewportForKeyboard();
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncViewportForKeyboard);
    window.visualViewport.addEventListener('scroll', syncViewportForKeyboard);
  }

  void nextTick(() => {
    scrollToBottom();
    isAtChatBottom.value = true;
    isPinnedToLatest.value = true;
    unseenBottomEventCount.value = 0;
    lastTimelineToken.value = timelineEventToken.value;
  });
  nowInterval = window.setInterval(() => {
    now.value = Date.now();
  }, 60_000);
});

watch(
  () => currentSession.value?.accountSlot,
  (nextSlot) => {
    applyStoredPartnerNickname(nextSlot);
    applyStoredWallpaper(nextSlot);
  }
);

watch(timelineEventToken, async (nextToken, previousToken) => {
  if (!nextToken) {
    lastTimelineToken.value = nextToken;
    return;
  }

  await nextTick();

  const nearBottom = isNearChatBottom();
  const nextCount = conversationTimelineWithDividers.value.length;
  const previousCount = previousToken ? previousToken.split('|').filter(Boolean).length : 0;

  if (isPinnedToLatest.value || nearBottom) {
    scrollToBottom();
    unseenBottomEventCount.value = 0;
    isAtChatBottom.value = true;
    isPinnedToLatest.value = true;
    lastTimelineToken.value = nextToken;
    return;
  }

  const addedCount = Math.max(0, nextCount - previousCount);
  unseenBottomEventCount.value += addedCount > 0 ? addedCount : 1;
  isAtChatBottom.value = false;
  lastTimelineToken.value = nextToken;
});

watch(
  [() => currentSession.value?.accountSlot, () => currentAccount.value?.name],
  async ([slot, accountName]) => {
    if (slot !== 1 && slot !== 2) {
      if (stream.isConnected.value) {
        await stream.disconnect();
      }
      return;
    }

    console.log(`[CALL][slot${slot}] auto-connect watcher — connecting Stream for ${accountName}`);
    try {
      await stream.connectForSlot(slot, accountName || '');
      console.log(`[CALL][slot${slot}] auto-connect watcher — connected`);
    } catch (error) {
      console.error(`[CALL][slot${slot}] auto-connect watcher — connect ERROR:`, error);
    }
  },
  { immediate: true }
);

watch(
  () => stream.phase.value,
  (nextPhase, previousPhase) => {
    const slot = currentSlot.value;
    console.log(`[CALL][slot${slot}] phase watcher (timer)`, {
      nextPhase,
      previousPhase,
      callJoinedAtMs: callJoinedAtMs.value,
      callTimerIntervalActive: callTimerInterval !== null,
    });

    if (nextPhase === 'joined' && previousPhase !== 'joined') {
      callJoinedAtMs.value = Date.now();
      callElapsedSeconds.value = 0;
      console.log(`[CALL][slot${slot}] timer started`, { callJoinedAtMs: callJoinedAtMs.value });

      if (callTimerInterval !== null) {
        clearInterval(callTimerInterval);
      }

      callTimerInterval = window.setInterval(() => {
        if (callJoinedAtMs.value === null) {
          callElapsedSeconds.value = 0;
          return;
        }

        callElapsedSeconds.value = Math.max(
          0,
          Math.floor((Date.now() - callJoinedAtMs.value) / 1000)
        );
      }, 1000);
      return;
    }

    if (nextPhase !== 'joined') {
      console.log(`[CALL][slot${slot}] timer stopped/reset`, {
        callElapsedSeconds: callElapsedSeconds.value,
        nextPhase,
      });
      if (callTimerInterval !== null) {
        clearInterval(callTimerInterval);
        callTimerInterval = null;
      }

      callJoinedAtMs.value = null;
      callElapsedSeconds.value = 0;
    }
  }
);

watch(
  () => stream.phase.value,
  async (nextPhase, previousPhase) => {
    const slot = currentSlot.value;
    console.log(`[CALL][slot${slot}] phase watcher (call-history)`, {
      activeOutgoingCallKind: activeOutgoingCallKind.value,
      callWasAnswered: callWasAnswered.value,
      nextPhase,
      previousPhase,
      streamLastError: stream.lastError.value || '(none)',
    });

    // Track when the call was actually answered
    if (nextPhase === 'joining' || nextPhase === 'joined') {
      callWasAnswered.value = true;
    }

    const wasRingingOut = previousPhase === 'ringing-outgoing';
    const wasAnswered = previousPhase === 'joining' || previousPhase === 'joined';
    const isInactive = nextPhase === 'idle' || nextPhase === 'ended' || nextPhase === 'error';

    if (nextPhase === 'error') {
      console.error(`[CALL][slot${slot}] phase ERROR — lastError="${stream.lastError.value}"`);
    }

    if (isInactive && wasRingingOut && !callWasAnswered.value && activeOutgoingCallKind.value) {
      const callKind = activeOutgoingCallKind.value;
      const latestStatus = getLatestPairCallStatus(callKind);
      console.log(`[CALL][slot${slot}] unanswered outgoing call ended`, { callKind, latestStatus });

      try {
        if (latestStatus === 'declined') {
          console.log(`[CALL][slot${slot}] partner declined — showing toast`);
          showCallToast(`${partnerName.value} declined your ${callKind} call`, 'declined');
        } else {
          console.log(`[CALL][slot${slot}] partner missed — logging to DB`);
          await logMissedCallReducer({ kind: callKind });
          showCallToast(`${partnerName.value} missed your call`, 'missed');
        }
      } catch (error) {
        console.error(`[CALL][slot${slot}] logMissedCall ERROR:`, error);
      } finally {
        activeOutgoingCallKind.value = null;
      }
    } else if (isInactive && wasAnswered) {
      console.log(`[CALL][slot${slot}] answered call ended — finalizing`);
      await finalizeLoggedOutgoingCall();
    }

    if (isInactive) {
      callWasAnswered.value = false;
      callDeclinedByPartner.value = false;
    }
  }
);

watch(
  () => ({
    kind: activeOutgoingCallKind.value,
    locked: stream.isActionLocked.value,
    phase: stream.phase.value,
  }),
  ({ kind, locked, phase }) => {
    if (!kind || locked || phase !== 'ringing-outgoing') {
      return;
    }

    if (getLatestPairCallStatus(kind) !== 'declined') {
      return;
    }

    const slot = currentSlot.value;
    console.log(
      `[CALL][slot${slot}] partner-declined watcher — partner declined ${kind} call, ending immediately`
    );

    // Partner declined — immediately dismiss the ringing UI before endCall transitions
    // through 'leaving', which would briefly re-show the overlay.
    callDeclinedByPartner.value = true;
    activeOutgoingCallKind.value = null; // Prevent phase watcher from re-processing.
    showCallToast(`${partnerName.value} declined your ${kind} call`, 'declined');

    void stream.endCall().catch((error) => {
      console.error(`[CALL][slot${slot}] partner-declined watcher — endCall ERROR:`, error);
    });
  }
);

watch(
  () => {
    const latestRow = getLatestPairCallRow();
    if (!latestRow) {
      return '';
    }

    const endedAt = latestRow.endedAt?.microsSinceUnixEpoch?.toString() || 'none';
    return `${latestRow.id.toString()}|${latestRow.status}|${endedAt}`;
  },
  async (signature) => {
    if (!signature) {
      return;
    }

    const latestRow = getLatestPairCallRow();
    if (!latestRow) {
      return;
    }

    const latestId = latestRow.id.toString();
    const terminalStatuses = new Set(['completed', 'canceled', 'declined', 'missed']);
    if (!terminalStatuses.has(latestRow.status)) {
      return;
    }

    if (latestRow.callerSlot === currentSlot.value) {
      return;
    }

    if (lastHandledRemoteEndedCallId.value === latestId) {
      return;
    }

    if (!isCallPhaseActive(stream.phase.value) || stream.isActionLocked.value) {
      return;
    }

    const slot = currentSlot.value;
    lastHandledRemoteEndedCallId.value = latestId;
    console.log(`[CALL][slot${slot}] remote-end watcher — partner ended call, closing local call`, {
      latestId,
      status: latestRow.status,
    });

    try {
      await stream.leaveCall();
    } catch (error) {
      console.error(`[CALL][slot${slot}] remote-end watcher — leaveCall ERROR:`, error);
    }
  }
);

// ── Notifications ────────────────────────────────────────────────────────────

// New incoming message notification
watch(
  messages,
  (nextMessages) => {
    if (!currentSettings.value.messageAlerts) return;
    for (const msg of nextMessages) {
      const key = msg.id.toString();
      if (seenMessageIds.value.has(key)) continue;
      seenMessageIds.value.add(key);
      // Only notify for messages addressed to us from the partner
      if (msg.senderSlot !== partnerSlot.value || msg.recipientSlot !== currentSlot.value) continue;
      const senderName = partnerName.value || 'Partner';
      const body = msg.kind === 'gif' ? `${senderName} sent a GIF 🖼️` : msg.text || 'New message';
      notify(`💬 ${senderName}`, body);
    }
  },
  { deep: true }
);

// Incoming call notification
watch(
  () => `${stream.phase.value}:${stream.currentCall.value?.cid ?? ''}`,
  (nextKey) => {
    if (!currentSettings.value.callAlerts) return;
    if (stream.phase.value !== 'ringing-incoming') return;
    if (nextKey === lastIncomingCallNotifiedKey.value) return;
    lastIncomingCallNotifiedKey.value = nextKey;
    notify('📞 Incoming call', `${partnerName.value || 'Partner'} is calling you.`);
  }
);

// Also catch call.ring from the client-level event for redundancy (fires before phase propagates)
watch(
  () => {
    const ev = stream.lastClientEvent.value;
    return ev?.type === 'call.ring' ? `call.ring:${(ev as any).call_cid ?? ''}` : '';
  },
  (nextKey) => {
    if (!currentSettings.value.callAlerts || !nextKey) return;
    if (nextKey === lastIncomingCallNotifiedKey.value) return;
    lastIncomingCallNotifiedKey.value = nextKey;
    notify('📞 Incoming call', `${partnerName.value || 'Partner'} is calling you.`);
  }
);

// Call event notifications (rejected / ended by partner)
watch(
  () =>
    stream.lastCallEvent.value
      ? `${stream.lastCallEvent.value.type}:${stream.lastCallEvent.value.call_cid ?? ''}`
      : '',
  (nextKey) => {
    if (!currentSettings.value.callAlerts) return;
    if (!nextKey || nextKey === lastCallEventNotifiedKey.value) return;
    lastCallEventNotifiedKey.value = nextKey;
    const eventType = stream.lastCallEvent.value?.type;
    if (eventType === 'call.rejected') {
      notify('Call declined', `${partnerName.value || 'Partner'} declined your call.`);
    } else if (eventType === 'call.ended') {
      notify('Call ended', `${partnerName.value || 'Partner'} ended the call.`);
    }
  }
);

onBeforeUnmount(() => {
  if (window.visualViewport) {
    window.visualViewport.removeEventListener('resize', syncViewportForKeyboard);
    window.visualViewport.removeEventListener('scroll', syncViewportForKeyboard);
  }

  if (nowInterval !== null) {
    clearInterval(nowInterval);
  }

  if (callToastTimer !== null) {
    clearTimeout(callToastTimer);
  }

  if (callTimerInterval !== null) {
    clearInterval(callTimerInterval);
  }

  if (typingIdleTimer !== null) {
    clearTimeout(typingIdleTimer);
  }

  void clearTypingState();
  void stream.disconnect();
});
</script>

<style scoped>
/* Incoming call banner */
.banner-slide-enter-active,
.banner-slide-leave-active {
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.25s ease;
}
.banner-slide-enter-from,
.banner-slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.chat-bubble-me {
  border-bottom-right-radius: 4px;
}
.chat-bubble-partner {
  border-top-left-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

/* Placeholder for contenteditable */
[data-placeholder]:empty:before {
  content: attr(data-placeholder);
  color: #94a3b8;
  font-style: italic;
  pointer-events: none;
}

[data-placeholder]:focus:empty:before {
  content: none;
}
</style>
