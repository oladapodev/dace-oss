<template>
  <div class="h-full overflow-y-auto px-3 pb-4">
    <div class="space-y-3 pt-2">
      <div class="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        {{ messages.length ? `${messages.length} messages` : 'Start your chat' }}
      </div>

      <div
        v-if="partnerTyping"
        class="inline-flex items-center rounded-full border border-purple-100 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700"
      >
        {{ partnerName || 'Partner' }} is typing...
      </div>

      <div
        v-for="chatMessage in messages"
        :key="chatMessage.id.toString()"
        class="flex"
        :class="chatMessage.senderSlot === currentSlot ? 'justify-end' : 'justify-start'"
      >
        <article
          class="max-w-[82%] rounded-2xl px-3 py-2 shadow-sm"
          :class="
            chatMessage.senderSlot === currentSlot
              ? 'rounded-tr-sm bg-gradient-to-br from-purple-600 to-purple-500 text-white'
              : 'rounded-tl-sm border border-slate-100 bg-white text-slate-800'
          "
        >
          <p
            v-if="chatMessage.text"
            class="whitespace-pre-wrap break-words text-sm leading-relaxed"
          >
            {{ chatMessage.text }}
          </p>

          <button
            v-if="chatMessage.gifUrl"
            class="mt-1 block overflow-hidden rounded-xl border border-black/10"
            @click="emit('openGif', chatMessage.gifUrl)"
          >
            <img :src="chatMessage.gifUrl" alt="GIF message" class="max-h-56 w-full object-cover" />
          </button>

          <p
            class="mt-1 text-right text-[10px]"
            :class="chatMessage.senderSlot === currentSlot ? 'text-white/75' : 'text-slate-400'"
          >
            {{ formatTimestamp(chatMessage.createdAt) }}
          </p>
        </article>
      </div>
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
