<template>
  <section class="rounded-2xl border border-slate-100 bg-white p-3 shadow-sm">
    <div class="flex items-center gap-2">
      <input
        id="gif-search"
        :value="searchTerm"
        class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-purple-300 focus:ring"
        placeholder="Search GIFs..."
        @input="emit('update:searchTerm', targetValue($event))"
        @keyup.enter="emit('search')"
      />
      <button
        class="rounded-xl bg-purple-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-60"
        :disabled="isSearching"
        @click="emit('search')"
      >
        {{ isSearching ? '...' : 'Search' }}
      </button>
    </div>

    <div class="mt-2 flex items-center justify-between text-xs">
      <p class="font-medium text-slate-500">{{ results.length }} results</p>
      <button class="font-semibold text-slate-500 hover:text-slate-700" @click="emit('clear')">
        Clear
      </button>
    </div>

    <p
      v-if="error"
      class="mt-2 rounded-lg border border-red-200 bg-red-50 px-2 py-1 text-xs text-red-700"
    >
      {{ error }}
    </p>

    <div class="mt-3 grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
      <article
        v-for="gif in results"
        :key="gif.id"
        class="overflow-hidden rounded-xl border border-slate-100 bg-slate-50"
      >
        <button class="block w-full" @click="emit('open', gif.url)">
          <img :src="gif.previewUrl" :alt="gif.title || 'GIF'" class="h-24 w-full object-cover" />
        </button>
        <div class="space-y-1 p-2">
          <p class="line-clamp-1 text-[11px] text-slate-600">{{ gif.title || 'Untitled GIF' }}</p>
          <button
            class="w-full rounded-lg bg-purple-600 px-2 py-1 text-xs font-semibold text-white"
            @click="emit('send', gif.url)"
          >
            Send
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { GifResult } from '../../composables/useGiphy';

defineProps<{
  error: string;
  isSearching: boolean;
  results: GifResult[];
  searchTerm: string;
}>();

const emit = defineEmits<{
  clear: [];
  open: [gifUrl: string];
  search: [];
  send: [gifUrl: string];
  'update:searchTerm': [value: string];
}>();

function targetValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}
</script>
