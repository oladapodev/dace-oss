<template>
  <div>
    <h2>First-time setup</h2>
    <p>Create the two account slots and their 4-digit PINs.</p>

    <div>
      <label for="bootstrap-first-name">First person name</label>
      <input
        id="bootstrap-first-name"
        :value="firstName"
        @input="emit('update:firstName', targetValue($event))"
      />
    </div>

    <div>
      <label for="bootstrap-first-pin">First person PIN</label>
      <input
        id="bootstrap-first-pin"
        :value="firstPin"
        inputmode="numeric"
        maxlength="4"
        type="password"
        @input="emit('update:firstPin', targetValue($event))"
      />
    </div>

    <div>
      <label for="bootstrap-second-name">Second person name</label>
      <input
        id="bootstrap-second-name"
        :value="secondName"
        @input="emit('update:secondName', targetValue($event))"
      />
    </div>

    <div>
      <label for="bootstrap-second-pin">Second person PIN</label>
      <input
        id="bootstrap-second-pin"
        :value="secondPin"
        inputmode="numeric"
        maxlength="4"
        type="password"
        @input="emit('update:secondPin', targetValue($event))"
      />
    </div>

    <button :disabled="pending" @click="emit('submit')">
      {{ pending ? 'Setting up...' : 'Create two-person chat' }}
    </button>

    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  error: string;
  firstName: string;
  firstPin: string;
  pending: boolean;
  secondName: string;
  secondPin: string;
}>();

const emit = defineEmits<{
  submit: [];
  'update:firstName': [value: string];
  'update:firstPin': [value: string];
  'update:secondName': [value: string];
  'update:secondPin': [value: string];
}>();

function targetValue(event: Event): string {
  return (event.target as HTMLInputElement | null)?.value ?? '';
}
</script>
