<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      <!-- Header -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 class="text-3xl font-bold text-gray-800 mb-4">SpacetimeDB Nuxt App</h1>

        <div class="flex items-center gap-2">
          <span class="text-gray-600">Status:</span>
          <div class="flex items-center gap-2">
            <div
              class="w-3 h-3 rounded-full"
              :class="conn?.isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'"
            ></div>
            <strong :class="conn?.isActive ? 'text-green-600' : 'text-red-600'">
              {{ conn?.isActive ? 'Connected' : 'Disconnected' }}
            </strong>
          </div>
        </div>
      </div>

      <!-- Add Person Form -->
      <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">Add Person</h2>
        <form class="flex gap-3" @submit.prevent="addPerson">
          <input
            v-model="name"
            type="text"
            placeholder="Enter name"
            class="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            :disabled="!conn?.isActive"
          />
          <button
            type="submit"
            class="px-6 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            :disabled="!conn?.isActive"
          >
            Add
          </button>
        </form>
      </div>

      <!-- People List -->
      <div class="bg-white rounded-lg shadow-lg p-6">
        <h2 class="text-xl font-semibold text-gray-700 mb-4">
          People ({{ displayPeople.length }})
        </h2>
        <p v-if="displayPeople.length === 0" class="text-gray-500 italic">
          No people yet. Add someone above!
        </p>
        <ul v-else class="space-y-2">
          <li
            v-for="(person, index) in displayPeople"
            :key="index"
            class="px-4 py-3 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors"
          >
            <span class="text-gray-800">{{ person.name }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { tables, reducers } from '../module_bindings';

const name = ref('');

// Fetch initial data server-side for SSR
const { data: initialPeople } = await useFetch('/api/people');

// On the client, use real-time composables
let conn: ReturnType<typeof import('spacetimedb/vue').useSpacetimeDB> | undefined;
let people: ReturnType<typeof import('spacetimedb/vue').useTable>[0] | undefined;
let isReady: ReturnType<typeof import('spacetimedb/vue').useTable>[1] | undefined;
let addReducer: ((params: { name: string }) => Promise<void>) | undefined;

if (import.meta.client) {
  try {
    const { useSpacetimeDB, useTable, useReducer } = await import('spacetimedb/vue');
    conn = useSpacetimeDB();
    const [tableData, tableReady] = useTable(tables.person);
    people = tableData;
    isReady = tableReady;
    addReducer = useReducer(reducers.add);
  } catch {}
}

// Use real-time data once connected, fall back to SSR data
const displayPeople = computed(() => {
  if (conn?.isActive && people?.value) {
    return people.value;
  }
  return initialPeople.value ?? [];
});

const addPerson = () => {
  if (!name.value.trim() || !conn?.isActive || !addReducer) return;
  addReducer({ name: name.value });
  name.value = '';
};
</script>
