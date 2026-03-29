<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])
const title = ref('')

const submit = () => {
  const trimmed = title.value.trim()
  if (!trimmed) return
  emit('add', trimmed)
  title.value = ''
}
</script>

<template>
  <form class="flex gap-3" @submit.prevent="submit">
    <input
      v-model="title"
      type="text"
      placeholder="Add a new todo..."
      class="flex-1 h-12 px-4 rounded-2xl text-base outline-none transition-all duration-200"
      style="background: var(--color-gray-100); color: var(--color-gray-900)"
    />
    <button
      type="submit"
      class="h-12 px-6 rounded-2xl text-base font-semibold text-white transition-all duration-200 hover:brightness-110 active:brightness-95"
      :style="title.trim()
        ? 'background: #007AFF; opacity: 1; cursor: pointer'
        : 'background: #007AFF; opacity: 0.4; cursor: not-allowed'"
      :disabled="!title.trim()"
    >
      Add
    </button>
  </form>
</template>
