<template>
  <Transition name="fade-up">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-3"
      @click.self="close"
    >
      <div class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">Attach</h3>
          <button
            class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            @click="close"
          >
            <X class="h-4 w-4" />
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button
            class="rounded-2xl border border-slate-200 p-3 text-left hover:border-purple-200 hover:bg-purple-50"
            @click="pick('pictures')"
          >
            <p class="text-sm font-semibold text-slate-800">Pictures</p>
            <p class="text-xs text-slate-500">Send an image</p>
          </button>
          <button
            class="rounded-2xl border border-slate-200 p-3 text-left hover:border-purple-200 hover:bg-purple-50"
            @click="pick('videos')"
          >
            <p class="text-sm font-semibold text-slate-800">Videos</p>
            <p class="text-xs text-slate-500">Share a clip</p>
          </button>
          <button
            class="rounded-2xl border border-slate-200 p-3 text-left hover:border-purple-200 hover:bg-purple-50"
            @click="pick('gif')"
          >
            <p class="text-sm font-semibold text-slate-800">GIF</p>
            <p class="text-xs text-slate-500">Giphy search</p>
          </button>
          <button
            class="rounded-2xl border border-slate-200 p-3 text-left hover:border-purple-200 hover:bg-purple-50"
            @click="pick('document')"
          >
            <p class="text-sm font-semibold text-slate-800">Document</p>
            <p class="text-xs text-slate-500">PDF, DOC, TXT</p>
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next';

const props = defineProps<{ modelValue: boolean }>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  select: [type: string];
}>();

const close = () => emit('update:modelValue', false);

const pick = (type: string) => {
  emit('select', type);
  if (type !== 'gif') {
    emit('update:modelValue', false);
  }
};
</script>

<style scoped>
.fade-up-enter-active,
.fade-up-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.fade-up-enter-from,
.fade-up-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
