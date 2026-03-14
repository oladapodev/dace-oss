<template>
  <div class="emoji-picker">
    <div class="emoji-header">
      <h3 class="text-sm font-medium text-slate-700 mb-2">Choose an emoji</h3>
    </div>
    <div class="emoji-container">
      <div class="emoji-grid">
        <button
          v-for="emoji in emojis"
          :key="emoji"
          @click="selectEmoji(emoji)"
          class="emoji-button"
        >
          {{ emoji }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  emojis: string[];
}>();

const emit = defineEmits<{
  select: [emoji: string];
}>();

const selectEmoji = (emoji: string) => {
  emit('select', emoji);
};
</script>

<style scoped>
.emoji-picker {
  max-height: 200px;
  padding: 12px;
}

.emoji-header {
  margin-bottom: 8px;
}

.emoji-container {
  max-height: 160px;
  overflow-y: auto;
}

.emoji-grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
}

.emoji-button {
  width: 36px;
  height: 36px;
  border: none;
  background: none;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.emoji-button:hover {
  background-color: rgba(147, 51, 234, 0.1);
}

.emoji-button:active {
  background-color: rgba(147, 51, 234, 0.2);
  transform: scale(0.95);
}
</style>
