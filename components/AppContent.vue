<template>
  <div
    class="relative mx-auto h-[100dvh] w-full max-w-none overflow-hidden border-x-0 border-slate-200 bg-white shadow-none md:max-w-md md:border-x md:shadow-2xl"
  >
    <div class="absolute inset-x-0 top-0 z-30 bg-white/90 px-3 py-2 backdrop-blur">
      <div
        class="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500"
      >
        <span>Two-Person Private Chat</span>
        <span>{{ conn.isActive ? 'SpacetimeDB Connected' : 'SpacetimeDB Offline' }}</span>
      </div>
      <div class="mt-1 flex items-center justify-between text-xs text-slate-500">
        <span class="truncate pr-2">Identity: {{ myIdentityHex || 'not connected yet' }}</span>
        <div class="flex items-center gap-2">
          <button
            v-if="notificationPermission !== 'granted'"
            class="rounded-full border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600"
            @click="requestNotifications"
          >
            Enable notifications
          </button>
          <button
            v-if="currentSession"
            class="rounded-full border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600"
            @click="logoutFromChat"
          >
            Logout
          </button>
        </div>
      </div>
    </div>

    <div class="pt-[72px] h-full">
      <div
        v-if="!accountsReady || !sessionsReady || !presenceReady || !messagesReady || !typingReady"
        class="grid h-full place-items-center bg-slate-50 px-6 text-center"
      >
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Love Chat</p>
          <p class="mt-2 text-sm text-slate-600">Loading realtime chat state...</p>
        </div>
      </div>

      <ChatBootstrapScreen
        v-else-if="accounts.length === 0"
        :error="bootstrapError"
        :first-name="bootstrapFirstName"
        :first-pin="bootstrapFirstPin"
        :pending="bootstrapPending"
        :second-name="bootstrapSecondName"
        :second-pin="bootstrapSecondPin"
        @submit="bootstrapChatApp"
        @update:first-name="bootstrapFirstName = $event"
        @update:first-pin="bootstrapFirstPin = $event"
        @update:second-name="bootstrapSecondName = $event"
        @update:second-pin="bootstrapSecondPin = $event"
      />

      <div
        v-else-if="accounts.length !== 2"
        class="grid h-full place-items-center bg-amber-50 px-6 text-center"
      >
        <p class="rounded-2xl border border-amber-200 bg-white px-4 py-3 text-sm text-amber-700">
          Expected exactly two accounts. Current count: {{ accounts.length }}
        </p>
      </div>

      <ChatLoginScreen
        v-else-if="!currentSession"
        :accounts="sortedAccounts"
        :error="loginError"
        :pending="loginPending"
        :pin="loginPin"
        :preferred-slot="preferredSlot"
        @submit="loginToChat"
        @update:pin="loginPin = $event"
      />

      <ChatRoomScreen
        v-else
        :call-phase-label="callPhaseLabel"
        :can-accept-call="canAcceptCall"
        :can-end-call="canEndCall"
        :can-leave-call="canLeaveCall"
        :can-reject-call="canRejectCall"
        :can-start-call="canStartCall"
        :can-toggle-camera="canToggleCamera"
        :can-toggle-mute="canToggleMute"
        :current-account-name="currentAccount?.name || ''"
        :current-slot="currentSession.accountSlot"
        :emojis="emojis"
        :giphy-error="giphy.error.value"
        :giphy-searching="giphy.isSearching.value"
        :gif-results="giphy.results.value"
        :gif-search-term="gifSearchTerm"
        :local-video-ref="localVideoRef"
        :message-draft="messageDraft"
        :message-error="messageError"
        :message-pending="messagePending"
        :messages="sortedMessages"
        :partner-last-seen="partnerPresence?.lastSeen"
        :partner-name="partnerAccount?.name || ''"
        :partner-online="Boolean(partnerPresence?.online)"
        :partner-typing="partnerTyping"
        :remote-audio-ref="remoteAudioRef"
        :remote-participant-label="remoteParticipantLabel"
        :remote-video-ref="remoteVideoRef"
        :stream-connection-label="stream.connectionLabel.value"
        :stream-current-call-id="stream.currentCall.value?.id ?? ''"
        :stream-current-mode="stream.currentMode.value"
        :stream-is-action-locked="stream.isActionLocked.value"
        :stream-is-camera-enabled="stream.isCameraEnabled.value"
        :stream-is-muted="stream.isMuted.value"
        :stream-last-call-event-type="stream.lastCallEvent.value?.type ?? ''"
        :stream-last-client-event-type="stream.lastClientEvent.value?.type ?? ''"
        :stream-last-error="stream.lastError.value"
        :stream-pending-operation="stream.pendingOperation.value"
        :stream-pending-operation-label="stream.pendingOperationLabel.value"
        @accept-call="acceptIncomingCall"
        @append-emoji="appendEmoji"
        @clear-draft="clearDraft"
        @clear-gif-results="giphy.clearResults"
        @end-call="endCurrentCall"
        @leave-call="leaveCurrentCall"
        @open-gif="openGif"
        @reject-call="rejectCurrentCall"
        @search-gifs="searchGifs"
        @send-gif-message="sendGifMessage"
        @send-text-message="sendTextMessage"
        @start-video-call="startVideoCall"
        @start-voice-call="startVoiceCall"
        @toggle-camera="toggleCamera"
        @toggle-mute="toggleMute"
        @update:gif-search-term="gifSearchTerm = $event"
        @update:message-draft="updateMessageDraft"
      />
    </div>

    <p
      v-if="globalError"
      class="absolute bottom-3 left-3 right-3 z-40 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
    >
      {{ globalError }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useReducer, useSpacetimeDB, useTable } from 'spacetimedb/vue';
import { reducers, tables } from '../module_bindings';
import { formatTimestamp, getPartnerSlot, isFourDigitPin } from '../utils/chat';

const LAST_SLOT_KEY = 'love-chat:last-slot';
const TYPING_TIMEOUT_MS = 1200;

const conn = useSpacetimeDB();
const localVideoRef = ref<HTMLVideoElement | null>(null);
const remoteVideoRef = ref<HTMLVideoElement | null>(null);
const remoteAudioRef = ref<HTMLAudioElement | null>(null);

const notifications = useNotifications();
const giphy = useGiphy();
const stream = useStreamVideo(localVideoRef, remoteVideoRef, remoteAudioRef);

const bootstrapChatReducer = useReducer(reducers.bootstrapChat);
const loginWithPinReducer = useReducer(reducers.loginWithPin);
const logoutReducer = useReducer(reducers.logout);
const sendMessageReducer = useReducer(reducers.sendMessage);
const setTypingReducer = useReducer(reducers.setTyping);
const clearTypingReducer = useReducer(reducers.clearTyping);

const myIdentityHex = computed(() => conn.identity?.toHexString() ?? '');
const notificationPermission = computed(() => notifications.permission.value);
const preferredSlot = ref<number | null>(null);

if (import.meta.client) {
  const stored = window.localStorage.getItem(LAST_SLOT_KEY);
  preferredSlot.value = stored ? Number(stored) : null;
}

const bootstrapFirstName = ref('');
const bootstrapFirstPin = ref('');
const bootstrapSecondName = ref('');
const bootstrapSecondPin = ref('');
const bootstrapError = ref('');
const bootstrapPending = ref(false);

const loginPin = ref('');
const loginError = ref('');
const loginPending = ref(false);

const messageDraft = ref('');
const messageError = ref('');
const messagePending = ref(false);

const gifSearchTerm = ref('');
const globalError = ref('');
const typingTimeout = ref<ReturnType<typeof setTimeout> | null>(null);
const typingActive = ref(false);
const lastIncomingCallKey = ref('');
const lastCallEventKey = ref('');

const emojis = ['😀', '🥹', '😘', '❤️', '🔥', '🥰', '😭', '😴', '🙏', '🎉'];

const [accountRows, accountsReady] = useTable(tables.chatAccount, {
  onInsert: (row) => console.log('chatAccount insert', row),
  onUpdate: (oldRow, newRow) => console.log('chatAccount update', oldRow, newRow),
  onDelete: (row) => console.log('chatAccount delete', row),
});

const [sessionRows, sessionsReady] = useTable(tables.chatSession, {
  onInsert: (row) => console.log('chatSession insert', row),
  onUpdate: (oldRow, newRow) => console.log('chatSession update', oldRow, newRow),
  onDelete: (row) => console.log('chatSession delete', row),
});

const [presenceRows, presenceReady] = useTable(tables.presence, {
  onInsert: (row) => {
    console.log('presence insert', row);
    maybeNotifyPresence(undefined, row);
  },
  onUpdate: (oldRow, newRow) => {
    console.log('presence update', oldRow, newRow);
    maybeNotifyPresence(oldRow, newRow);
  },
  onDelete: (row) => console.log('presence delete', row),
});

const [messageRows, messagesReady] = useTable(tables.message, {
  onInsert: (row) => {
    console.log('message insert', row);
    maybeNotifyMessage(row);
  },
  onUpdate: (oldRow, newRow) => console.log('message update', oldRow, newRow),
  onDelete: (row) => console.log('message delete', row),
});

const [typingRows, typingReady] = useTable(tables.typingState, {
  onInsert: (row) => console.log('typingState insert', row),
  onUpdate: (oldRow, newRow) => console.log('typingState update', oldRow, newRow),
  onDelete: (row) => console.log('typingState delete', row),
});

const accounts = computed(() => accountRows.value);
const sessions = computed(() => sessionRows.value);
const presences = computed(() => presenceRows.value);
const messages = computed(() => messageRows.value);
const typingStates = computed(() => typingRows.value);

const sortedAccounts = computed(() =>
  accounts.value.slice().sort((left, right) => left.slot - right.slot)
);

const currentSession = computed(() =>
  sessions.value.find((session) => session.sender.toHexString() === myIdentityHex.value)
);

const currentAccount = computed(() =>
  accounts.value.find((account) => account.slot === currentSession.value?.accountSlot)
);

const partnerSlot = computed(() => getPartnerSlot(currentSession.value?.accountSlot));

const partnerAccount = computed(() =>
  accounts.value.find((account) => account.slot === partnerSlot.value)
);

const partnerPresence = computed(() =>
  presences.value.find((presence) => presence.slot === partnerSlot.value)
);

const partnerTyping = computed(() =>
  typingStates.value.some(
    (row) =>
      row.slot === partnerSlot.value &&
      row.isTyping &&
      row.targetSlot === currentSession.value?.accountSlot
  )
);

const sortedMessages = computed(() =>
  messages.value.slice().sort((left, right) => {
    if (left.createdAt.microsSinceUnixEpoch === right.createdAt.microsSinceUnixEpoch) {
      return left.id < right.id ? -1 : 1;
    }
    return left.createdAt.microsSinceUnixEpoch < right.createdAt.microsSinceUnixEpoch ? -1 : 1;
  })
);

const callPhaseLabel = computed(() => {
  switch (stream.phase.value) {
    case 'starting':
      return 'starting';
    case 'ringing-incoming':
      return 'ringing incoming';
    case 'ringing-outgoing':
      return 'ringing outgoing';
    case 'joining':
      return 'joining';
    case 'joined':
      return 'joined';
    case 'leaving':
      return 'leaving';
    case 'ended':
      return 'ended';
    case 'error':
      return 'error';
    default:
      return 'idle';
  }
});

const canStartCall = computed(
  () =>
    Boolean(currentSession.value) &&
    stream.isConnected.value &&
    !stream.isBusy.value &&
    !stream.isActionLocked.value
);
const canAcceptCall = computed(
  () => stream.phase.value === 'ringing-incoming' && !stream.isActionLocked.value
);
const canRejectCall = computed(
  () =>
    (stream.phase.value === 'ringing-incoming' || stream.phase.value === 'ringing-outgoing') &&
    !stream.isActionLocked.value
);
const canLeaveCall = computed(
  () => stream.phase.value === 'joined' && !stream.isActionLocked.value
);
const canEndCall = computed(
  () =>
    (stream.phase.value === 'ringing-incoming' ||
      stream.phase.value === 'ringing-outgoing' ||
      stream.phase.value === 'joining' ||
      stream.phase.value === 'joined') &&
    !stream.isActionLocked.value
);
const canToggleMute = computed(
  () => stream.phase.value === 'joined' && !stream.isActionLocked.value
);
const canToggleCamera = computed(
  () =>
    stream.phase.value === 'joined' &&
    stream.currentMode.value === 'video' &&
    !stream.isActionLocked.value
);
const remoteParticipantLabel = computed(() => {
  if (stream.hasRemoteParticipant.value) {
    return 'joined';
  }
  if (stream.phase.value === 'ringing-outgoing') {
    return 'waiting for partner to answer';
  }
  if (stream.phase.value === 'ringing-incoming') {
    return 'waiting for you to answer';
  }
  if (stream.phase.value === 'joining' || stream.phase.value === 'joined') {
    return 'connecting media';
  }
  if (stream.phase.value === 'starting') {
    return 'preparing call';
  }
  if (stream.phase.value === 'leaving') {
    return 'disconnecting';
  }
  return 'not in call';
});

watch(
  currentSession,
  (session) => {
    if (!session || !import.meta.client) {
      return;
    }
    preferredSlot.value = session.accountSlot;
    window.localStorage.setItem(LAST_SLOT_KEY, String(session.accountSlot));
    loginError.value = '';
    bootstrapError.value = '';
  },
  { immediate: true }
);

watch(
  () => [currentSession.value?.accountSlot, currentAccount.value?.name] as const,
  async ([slot, name]) => {
    if (slot !== 1 && slot !== 2) {
      await stream.disconnect();
      return;
    }

    try {
      await stream.connectForSlot(slot, name ?? '');
    } catch (error) {
      globalError.value = toMessage(error);
    }
  },
  { immediate: true }
);

watch(
  () => `${stream.phase.value}:${stream.currentCall.value?.cid ?? ''}`,
  (nextKey, previousKey) => {
    if (!currentSession.value || nextKey === previousKey) {
      return;
    }
    if (stream.phase.value !== 'ringing-incoming' || nextKey === lastIncomingCallKey.value) {
      return;
    }

    lastIncomingCallKey.value = nextKey;
    notifications.notify(
      'Incoming call',
      `${partnerAccount.value?.name || 'Partner'} is calling you.`
    );
  }
);

watch(
  () =>
    stream.lastCallEvent.value
      ? `${stream.lastCallEvent.value.type}:${stream.lastCallEvent.value.call_cid ?? ''}`
      : '',
  (nextKey) => {
    if (!currentSession.value || !nextKey || nextKey === lastCallEventKey.value) {
      return;
    }

    lastCallEventKey.value = nextKey;
    const eventType = stream.lastCallEvent.value?.type;
    if (eventType === 'call.rejected') {
      notifications.notify(
        'Call update',
        `${partnerAccount.value?.name || 'Partner'} rejected the call.`
      );
    }
    if (eventType === 'call.ended') {
      notifications.notify(
        'Call update',
        `${partnerAccount.value?.name || 'Partner'} ended the call.`
      );
    }
  }
);

function maybeNotifyPresence(
  oldRow: (typeof presences.value)[number] | undefined,
  newRow: (typeof presences.value)[number]
): void {
  if (newRow.slot !== partnerSlot.value || oldRow?.online === newRow.online) {
    return;
  }

  const partnerName = partnerAccount.value?.name || 'Your partner';
  const body = newRow.online ? `${partnerName} is online.` : `${partnerName} went offline.`;
  notifications.notify('Love chat presence', body);
}

function maybeNotifyMessage(row: (typeof messages.value)[number]): void {
  if (!currentSession.value) {
    return;
  }
  if (row.recipientSlot !== currentSession.value.accountSlot) {
    return;
  }
  const senderName =
    accounts.value.find((account) => account.slot === row.senderSlot)?.name || 'Partner';
  const body = row.kind === 'gif' ? `${senderName} sent a GIF.` : row.text || 'New message';
  notifications.notify('New love chat message', body);
}

async function requestNotifications(): Promise<void> {
  await notifications.requestPermission();
}

async function bootstrapChatApp(): Promise<void> {
  bootstrapError.value = '';
  globalError.value = '';
  if (!isFourDigitPin(bootstrapFirstPin.value) || !isFourDigitPin(bootstrapSecondPin.value)) {
    bootstrapError.value = 'Each PIN must be exactly 4 digits.';
    return;
  }

  bootstrapPending.value = true;
  try {
    await bootstrapChatReducer({
      firstName: bootstrapFirstName.value,
      firstPin: bootstrapFirstPin.value,
      secondName: bootstrapSecondName.value,
      secondPin: bootstrapSecondPin.value,
    });
    bootstrapFirstName.value = '';
    bootstrapFirstPin.value = '';
    bootstrapSecondName.value = '';
    bootstrapSecondPin.value = '';
  } catch (error) {
    bootstrapError.value = toMessage(error);
  } finally {
    bootstrapPending.value = false;
  }
}

async function loginToChat(): Promise<void> {
  loginError.value = '';
  globalError.value = '';
  if (!isFourDigitPin(loginPin.value)) {
    loginError.value = 'PIN must be exactly 4 digits.';
    return;
  }

  loginPending.value = true;
  try {
    await loginWithPinReducer({ pin: loginPin.value });
    loginPin.value = '';
  } catch (error) {
    loginError.value = toMessage(error);
  } finally {
    loginPending.value = false;
  }
}

async function logoutFromChat(): Promise<void> {
  try {
    await clearTypingReducer();
  } catch {}

  try {
    await stream.disconnect();
    await logoutReducer();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

function updateMessageDraft(value: string): void {
  messageDraft.value = value;
  void handleTypingPing();
}

function appendEmoji(emoji: string): void {
  messageDraft.value += emoji;
  void handleTypingPing();
}

function clearDraft(): void {
  messageDraft.value = '';
  void clearTypingNow();
}

async function sendTextMessage(): Promise<void> {
  const text = messageDraft.value.trim();
  if (!text) {
    messageError.value = 'Write a message first.';
    return;
  }

  messagePending.value = true;
  messageError.value = '';
  try {
    await sendMessageReducer({ text, kind: 'text', gifUrl: undefined });
    messageDraft.value = '';
    await clearTypingNow();
  } catch (error) {
    messageError.value = toMessage(error);
  } finally {
    messagePending.value = false;
  }
}

async function sendGifMessage(gifUrl: string): Promise<void> {
  messagePending.value = true;
  messageError.value = '';
  try {
    await sendMessageReducer({ text: '', kind: 'gif', gifUrl });
  } catch (error) {
    messageError.value = toMessage(error);
  } finally {
    messagePending.value = false;
  }
}

async function searchGifs(): Promise<void> {
  await giphy.search(gifSearchTerm.value);
}

function openGif(gifUrl: string): void {
  if (!import.meta.client) {
    return;
  }
  window.open(gifUrl, '_blank', 'noopener,noreferrer');
}

async function handleTypingPing(): Promise<void> {
  if (!currentSession.value) {
    return;
  }

  if (!typingActive.value) {
    try {
      await setTypingReducer();
      typingActive.value = true;
    } catch (error) {
      globalError.value = toMessage(error);
      return;
    }
  }

  if (typingTimeout.value) {
    clearTimeout(typingTimeout.value);
  }
  typingTimeout.value = setTimeout(() => {
    void clearTypingNow();
  }, TYPING_TIMEOUT_MS);
}

async function clearTypingNow(): Promise<void> {
  if (typingTimeout.value) {
    clearTimeout(typingTimeout.value);
    typingTimeout.value = null;
  }
  if (!typingActive.value) {
    return;
  }

  try {
    await clearTypingReducer();
  } catch (error) {
    globalError.value = toMessage(error);
  } finally {
    typingActive.value = false;
  }
}

async function startVoiceCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.startVoiceCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function startVideoCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.startVideoCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function acceptIncomingCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.acceptCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function rejectCurrentCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.rejectCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function leaveCurrentCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.leaveCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function endCurrentCall(): Promise<void> {
  globalError.value = '';
  try {
    await stream.endCall();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function toggleMute(): Promise<void> {
  try {
    await stream.toggleMute();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

async function toggleCamera(): Promise<void> {
  try {
    await stream.toggleCamera();
  } catch (error) {
    globalError.value = toMessage(error);
  }
}

function toMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}

onBeforeUnmount(() => {
  if (typingTimeout.value) {
    clearTimeout(typingTimeout.value);
  }
  void clearTypingNow();
  void stream.disconnect();
});
</script>
