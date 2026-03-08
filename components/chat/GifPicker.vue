<template>
  <div>
    <h3>GIF search</h3>

    <div>
      <label for="gif-search">Search GIFs</label>
      <input
        id="gif-search"
        :value="searchTerm"
        @input="emit('update:searchTerm', targetValue($event))"
      />
      <button :disabled="isSearching" @click="emit('search')">
        {{ isSearching ? 'Searching...' : 'Search GIFs' }}
      </button>
      <button @click="emit('clear')">Clear GIF results</button>
    </div>

    <p v-if="error">{{ error }}</p>

    <div v-for="gif in results" :key="gif.id">
      <div>{{ gif.title || 'Untitled GIF' }}</div>
      <div>{{ gif.url }}</div>
      <button @click="emit('send', gif.url)">Send GIF</button>
      <button @click="emit('open', gif.url)">Open GIF</button>
    </div>
  </div>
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
