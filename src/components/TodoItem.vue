<script setup>
import { ref, nextTick } from 'vue'

const props = defineProps({
  todo: Object,
})

const emit = defineEmits(['update', 'delete'])

const editing = ref(false)
const editTitle = ref('')
const editInput = ref(null)

const startEdit = async () => {
  editing.value = true
  editTitle.value = props.todo.title
  await nextTick()
  editInput.value?.focus()
}

const saveEdit = () => {
  const trimmed = editTitle.value.trim()
  if (trimmed && trimmed !== props.todo.title) {
    emit('update', { title: trimmed })
  }
  editing.value = false
}

const cancelEdit = () => {
  editing.value = false
}

const toggleComplete = () => {
  emit('update', { completed: !props.todo.completed })
}
</script>

<template>
  <div
    class="group flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-colors duration-150 cursor-pointer hover:bg-[var(--color-gray-50)]"
    @click="toggleComplete"
    @dblclick.prevent="startEdit"
  >
    <div
      class="w-[22px] h-[22px] rounded-full border-2 shrink-0 flex items-center justify-center transition-all duration-200"
      :style="todo.completed
        ? 'background: var(--color-green); border-color: var(--color-green)'
        : 'background: transparent; border-color: var(--color-gray-300)'"
    >
      <svg
        v-if="todo.completed"
        class="w-3 h-3 text-white"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="3"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>

    <div class="flex-1 min-w-0">
      <input
        v-if="editing"
        ref="editInput"
        v-model="editTitle"
        type="text"
        class="w-full text-base bg-transparent outline-none"
        style="color: var(--color-gray-900)"
        @click.stop
        @keydown.enter="saveEdit"
        @keydown.escape="cancelEdit"
        @blur="saveEdit"
      />
      <span
        v-else
        class="text-base leading-snug select-none transition-all duration-200"
        :style="todo.completed
          ? 'color: var(--color-gray-400); text-decoration: line-through'
          : 'color: var(--color-gray-900)'"
      >
        {{ todo.title }}
      </span>
    </div>

    <button
      type="button"
      class="opacity-0 group-hover:opacity-100 transition-all duration-150 p-1.5 rounded-lg hover:bg-red-50 active:bg-red-100"
      title="Delete todo"
      @click.stop="emit('delete')"
    >
      <svg
        class="w-4 h-4 transition-colors duration-150"
        style="color: var(--color-gray-400)"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </div>
</template>
