<template>
  <div>
    <h3>Messages</h3>
    <div>{{ partnerTyping ? `${partnerName || 'Partner'} is typing...` : 'Typing idle' }}</div>
    <div>Total messages: {{ messages.length }}</div>

    <div v-for="chatMessage in messages" :key="chatMessage.id.toString()">
      <div>
        {{ chatMessage.senderSlot === currentSlot ? 'You' : partnerName || 'Partner' }}
        -
        {{ chatMessage.kind }}
        -
        {{ formatTimestamp(chatMessage.createdAt) }}
      </div>
      <div v-if="chatMessage.text">{{ chatMessage.text }}</div>
      <div v-if="chatMessage.gifUrl">{{ chatMessage.gifUrl }}</div>
      <button v-if="chatMessage.gifUrl" @click="emit('openGif', chatMessage.gifUrl)">
        Open GIF
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MessageView } from '../../types/chat-ui';
import { formatTimestamp } from '../../utils/chat';

defineProps<{
  currentSlot: number;
  messages: MessageView[];
  partnerName: string;
  partnerTyping: boolean;
}>();

const emit = defineEmits<{
  openGif: [gifUrl: string];
}>();
</script>
