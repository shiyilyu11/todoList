<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: Array,
})

defineEmits(['update', 'delete'])
</script>

<template>
  <div class="flex flex-col">
    <TransitionGroup name="todo">
      <div
        v-for="(todo, i) in todos"
        :key="todo.id"
      >
        <div
          v-if="i > 0"
          class="mx-4 h-[0.5px]"
          style="background: var(--color-gray-200)"
        ></div>
        <TodoItem
          :todo="todo"
          @update="(updates) => $emit('update', todo.id, updates)"
          @delete="$emit('delete', todo.id)"
        />
      </div>
    </TransitionGroup>
    <div
      v-if="todos.length === 0"
      class="py-16 text-center"
    >
      <p class="text-lg font-medium" style="color: var(--color-gray-400)">No todos</p>
      <p class="text-sm mt-1" style="color: var(--color-gray-300)">Add one to get started</p>
    </div>
  </div>
</template>

<style scoped>
.todo-enter-active,
.todo-leave-active {
  transition: all 0.25s ease;
}
.todo-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}
.todo-leave-to {
  opacity: 0;
  transform: translateX(16px);
}
.todo-move {
  transition: transform 0.25s ease;
}
</style>
