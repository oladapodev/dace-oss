<template>
  <div>
    <h2>PIN login</h2>
    <p>Available accounts</p>

    <div v-for="account in accounts" :key="account.slot">
      <div>Slot {{ account.slot }}: {{ account.name }}</div>
    </div>

    <p v-if="preferredSlot">Last used slot on this device: {{ preferredSlot }}</p>

    <div>
      <label for="login-pin">Enter 4-digit PIN</label>
      <input
        id="login-pin"
        :value="pin"
        inputmode="numeric"
        maxlength="4"
        type="password"
        @input="emit('update:pin', targetValue($event))"
      />
    </div>

    <button :disabled="pending" @click="emit('submit')">
      {{ pending ? 'Logging in...' : 'Login with PIN' }}
    </button>

    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import type { ChatAccountView } from '../../types/chat-ui';

defineProps<{
  accounts: ChatAccountView[];
  error: string;
  pending: boolean;
  pin: string;
  preferredSlot: number | null;
}>();

const emit = defineEmits<{
  submit: [];
  'update:pin': [value: string];
}>();

function targetValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}
</script>
