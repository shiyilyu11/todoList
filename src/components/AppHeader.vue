<script setup>
defineProps({
  statusFilter: String,
  completedCount: Number,
})

const emit = defineEmits(['update:statusFilter', 'clearCompleted'])

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]
</script>

<template>
  <header class="flex flex-col gap-6">
    <h1 class="text-[34px] font-bold tracking-tight" style="color: var(--color-gray-900)">
      Todos
    </h1>
    <div class="flex items-center justify-between">
      <div class="inline-flex rounded-xl p-1" style="background: var(--color-gray-100)">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          class="px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200"
          :style="statusFilter === tab.value
            ? 'background: white; color: var(--color-gray-900); box-shadow: 0 1px 3px rgba(0,0,0,0.08)'
            : 'background: transparent; color: var(--color-gray-500)'"
          @click="emit('update:statusFilter', tab.value)"
        >
          {{ tab.label }}
        </button>
      </div>
      <button
        v-if="completedCount > 0"
        type="button"
        class="px-4 py-1.5 text-sm font-medium rounded-xl transition-all duration-200 hover:brightness-95 active:brightness-90"
        style="background: #FF3B30; color: white"
        @click="emit('clearCompleted')"
      >
        Clear {{ completedCount }}
      </button>
    </div>
  </header>
</template>
