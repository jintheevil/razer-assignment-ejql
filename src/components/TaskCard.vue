<script setup>
import { computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import { formatGMT8 } from '@/utils/dateUtils'

const props = defineProps({
  task: { type: Object, required: true }
})

const store = useTaskStore()

const isTodo = computed(() => props.task.status === 'todo')
const isInProgress = computed(() => props.task.status === 'in-progress')
const isCompleted = computed(() => props.task.status === 'completed')
</script>

<template>
  <div class="card border-0 shadow-sm h-100" :aria-label="'Task: ' + task.title">
    <img
      v-if="task.imageUrl"
      :src="task.imageUrl"
      class="card-img-top"
      :alt="task.title"
    />
    <div v-else class="task-img-placeholder card-img-top"></div>

    <div class="card-body d-flex flex-column">
      <h6 class="card-title fw-bold" :class="{ 'text-decoration-line-through text-muted': isCompleted }">
        {{ task.title }}
      </h6>

      <p v-if="task.description" class="card-text text-muted small mb-2">
        {{ task.description }}
      </p>

      <p class="text-muted mb-2" style="font-size: 0.75rem;">
        Created At: {{ formatGMT8(task.createdAt) }}
      </p>

      <div class="mt-auto d-flex gap-2">
        <template v-if="isTodo">
          <button
            class="btn btn-sm btn-success"
            :aria-label="'Start task: ' + task.title"
            @click="store.startTask(task.id)"
          >
            Start
          </button>
          <button
            class="btn btn-sm btn-danger"
            :aria-label="'Remove task: ' + task.title"
            @click="store.deleteTask(task.id)"
          >
            Remove
          </button>
        </template>

        <template v-else-if="isInProgress">
          <button
            class="btn btn-sm btn-success"
            :aria-label="'Complete task: ' + task.title"
            @click="store.completeTask(task.id)"
          >
            Complete
          </button>
          <button
            class="btn btn-sm btn-secondary"
            :aria-label="'Cancel task: ' + task.title"
            @click="store.deleteTask(task.id)"
          >
            Cancel
          </button>
        </template>

        <template v-else-if="isCompleted">
          <span class="badge bg-success d-flex align-items-center">Completed</span>
          <button
            class="btn btn-sm btn-danger"
            :aria-label="'Remove task: ' + task.title"
            @click="store.deleteTask(task.id)"
          >
            Remove
          </button>
        </template>
      </div>
    </div>
  </div>
</template>
