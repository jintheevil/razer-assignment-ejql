<script setup>
import { computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import TaskCard from '@/components/TaskCard.vue'

const store = useTaskStore()

defineEmits(['open-modal'])

const tabLabels = {
  'todo': 'Todo',
  'in-progress': 'In Progress',
  'completed': 'Completed'
}

const currentLabel = computed(() => tabLabels[store.activeTab] || 'Tasks')
</script>

<template>
  <section id="main-content" aria-label="Task list">

    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4 class="fw-bold mb-0">{{ currentLabel }}</h4>
      <button
        class="btn btn-success btn-sm"
        @click="$emit('open-modal')"
        aria-label="Create a new task"
      >
        + Create Task
      </button>
    </div>

    <!-- Spinner -->
    <div v-if="store.loading" class="text-center py-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Error alert -->
    <div v-if="store.error" class="alert alert-warning alert-dismissible fade show" role="alert">
      {{ store.error }}
      <button type="button" class="btn-close" @click="store.error = null" aria-label="Close"></button>
    </div>

    <TransitionGroup
      v-if="!store.loading"
      name="task-list"
      tag="div"
      class="row g-3"
    >
      <div
        v-for="task in store.filteredTasks"
        :key="task.id"
        class="col-12 col-md-6 col-lg-4"
      >
        <TaskCard :task="task" />
      </div>
    </TransitionGroup>

    <div
      v-if="!store.loading && store.filteredTasks.length === 0"
      class="text-center text-muted py-5"
    >
      <p class="mb-0">No tasks in this category.</p>
    </div>
  </section>
</template>
