<template>
  <div>
    <h3>Emoji picker</h3>
    <div>
      <button v-for="emoji in emojis" :key="emoji" @click="emit('select', emoji)">
        {{ emoji }}
      </button>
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
</script>
