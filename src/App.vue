<script setup>
import AppHeader from './components/AppHeader.vue'
import TodoForm from './components/TodoForm.vue'
import TodoList from './components/TodoList.vue'
import { useTodos } from './composables/useTodos.js'

const {
  filteredTodos,
  loading,
  error,
  statusFilter,
  addTodo,
  updateTodo,
  deleteTodo,
  clearCompleted,
  setStatusFilter,
  completedCount,
} = useTodos()
</script>

<template>
  <div class="min-h-screen bg-white px-4 py-8 md:py-16">
    <div class="mx-auto max-w-xl flex flex-col gap-8">
      <AppHeader
        :status-filter="statusFilter"
        :completed-count="completedCount"
        @update:status-filter="setStatusFilter"
        @clear-completed="clearCompleted"
      />
      <TodoForm @add="addTodo" />
      <div v-if="error" class="text-red-500 text-sm">{{ error }}</div>
      <div v-if="loading" class="flex justify-center py-12">
        <span class="loading loading-spinner loading-md"></span>
      </div>
      <TodoList
        v-else
        :todos="filteredTodos"
        @update="updateTodo"
        @delete="deleteTodo"
      />
    </div>
  </div>
</template>
