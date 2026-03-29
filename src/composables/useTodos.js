import { ref, computed, onMounted } from 'vue'
import * as api from '../api/todos.js'

const todos = ref([])
const loading = ref(false)
const error = ref(null)
const statusFilter = ref('all')

export const useTodos = () => {
  const filteredTodos = computed(() => {
    let result = todos.value

    if (statusFilter.value === 'active') {
      result = result.filter((t) => !t.completed)
    } else if (statusFilter.value === 'completed') {
      result = result.filter((t) => t.completed)
    }

    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  })

  const completedCount = computed(() =>
    todos.value.filter((t) => t.completed).length
  )

  const loadTodos = async () => {
    loading.value = true
    error.value = null
    try {
      todos.value = await api.fetchTodos()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  const addTodo = async (title) => {
    error.value = null
    try {
      const created = await api.createTodo({ title })
      todos.value.push(created)
    } catch (err) {
      error.value = err.message
    }
  }

  const updateTodo = async (id, updates) => {
    error.value = null
    try {
      const updated = await api.updateTodo(id, updates)
      const index = todos.value.findIndex((t) => t.id === id)
      if (index !== -1) todos.value[index] = updated
    } catch (err) {
      error.value = err.message
    }
  }

  const deleteTodo = async (id) => {
    error.value = null
    try {
      await api.deleteTodo(id)
      todos.value = todos.value.filter((t) => t.id !== id)
    } catch (err) {
      error.value = err.message
    }
  }

  const clearCompleted = async () => {
    error.value = null
    try {
      await api.clearCompleted()
      todos.value = todos.value.filter((t) => !t.completed)
    } catch (err) {
      error.value = err.message
    }
  }

  const setStatusFilter = (value) => { statusFilter.value = value }

  onMounted(loadTodos)

  return {
    filteredTodos,
    loading,
    error,
    statusFilter,
    completedCount,
    addTodo,
    updateTodo,
    deleteTodo,
    clearCompleted,
    setStatusFilter,
  }
}
