<template>
  <div
    class="mx-auto h-[100dvh] w-full max-w-md overflow-hidden border-x border-slate-200 bg-white font-['Rethink_Sans'] shadow-2xl"
  >
    <PreLoginPreloader v-if="showPreLoginPreloader" @continue="dismissPreLogin" />

    <div
      v-else-if="!accountsReady || !sessionsReady"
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

    <PostLoginCarousel
      v-else-if="showPostLoginCarousel && currentSession"
      @continue="enterChatFromCarousel"
    />

    <Login v-else-if="forceLogin || !currentSession" @login-success="handleLoginSuccess" />

    <Chat
      v-else
      :identity="conn.identity"
      @back="forceLogin = true"
      @logged-out="handleLoggedOut"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useReducer, useSpacetimeDB, useTable } from 'spacetimedb/vue';
import { reducers, tables } from '../module_bindings';
import Chat from '../views/Chat.vue';
import Login from '../views/Login.vue';
import PostLoginCarousel from '../views/PostLoginCarousel.vue';
import PreLoginPreloader from '../views/PreLoginPreloader.vue';
import ChatBootstrapScreen from './screens/ChatBootstrapScreen.vue';

const conn = useSpacetimeDB();

const bootstrapChatReducer = useReducer(reducers.bootstrapChat);

const [accountRows, accountsReady] = useTable(tables.chatAccount);
const [sessionRows, sessionsReady] = useTable(tables.chatSession);

const accounts = computed(() => accountRows.value);
const sessions = computed(() => sessionRows.value);
const myIdentityHex = computed(() => conn.identity?.toHexString() ?? '');

const currentSession = computed(() =>
  sessions.value.find((session) => session.sender.toHexString() === myIdentityHex.value)
);

const bootstrapFirstName = ref('');
const bootstrapFirstPin = ref('');
const bootstrapSecondName = ref('');
const bootstrapSecondPin = ref('');
const bootstrapError = ref('');
const bootstrapPending = ref(false);
const forceLogin = ref(false);
const showPreLoginPreloader = ref(true);
const showPostLoginCarousel = ref(false);
const lastSeenSessionKey = ref<string | null>(null);

const currentSessionKey = computed(() => {
  const session = currentSession.value;
  if (!session) {
    return null;
  }

  return `${session.sender.toHexString()}:${session.loggedInAt.microsSinceUnixEpoch.toString()}`;
});

watch(
  currentSessionKey,
  (nextKey, previousKey) => {
    if (!nextKey) {
      showPostLoginCarousel.value = false;
      lastSeenSessionKey.value = null;
      return;
    }

    if (showPreLoginPreloader.value) {
      return;
    }

    if (nextKey !== previousKey && nextKey !== lastSeenSessionKey.value) {
      showPostLoginCarousel.value = true;
    }
  },
  { immediate: true }
);

const handleLoginSuccess = () => {
  forceLogin.value = false;
  showPreLoginPreloader.value = false;
  // Session watcher opens carousel once the login session row is visible.
};

const dismissPreLogin = () => {
  showPreLoginPreloader.value = false;

  if (currentSessionKey.value && currentSessionKey.value !== lastSeenSessionKey.value) {
    showPostLoginCarousel.value = true;
  }
};

const enterChatFromCarousel = () => {
  showPostLoginCarousel.value = false;
  lastSeenSessionKey.value = currentSessionKey.value;
};

const handleLoggedOut = () => {
  forceLogin.value = false;
  showPreLoginPreloader.value = true;
  showPostLoginCarousel.value = false;
  lastSeenSessionKey.value = null;

  $fetch('/api/auth/chat-session-clear', { method: 'POST' }).catch((error) => {
    console.error('Failed to clear chat auth session cookie:', error);
  });
};

const bootstrapChatApp = async () => {
  bootstrapError.value = '';

  const firstName = bootstrapFirstName.value.trim();
  const secondName = bootstrapSecondName.value.trim();
  const firstPin = bootstrapFirstPin.value.trim();
  const secondPin = bootstrapSecondPin.value.trim();

  if (!firstName || !secondName || !firstPin || !secondPin) {
    bootstrapError.value = 'Both names and both 4-digit PINs are required.';
    return;
  }

  if (!/^\d{4}$/.test(firstPin) || !/^\d{4}$/.test(secondPin)) {
    bootstrapError.value = 'PINs must be exactly 4 digits.';
    return;
  }

  if (firstPin === secondPin) {
    bootstrapError.value = 'PINs must be different.';
    return;
  }

  bootstrapPending.value = true;
  try {
    await bootstrapChatReducer({
      firstName,
      firstPin,
      secondName,
      secondPin,
    });
  } catch (error) {
    bootstrapError.value =
      error instanceof Error ? error.message : 'Failed to create chat accounts.';
  } finally {
    bootstrapPending.value = false;
  }
};
</script>
