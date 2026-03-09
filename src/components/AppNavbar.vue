<script setup>
import { useTaskStore } from '@/stores/taskStore'

const store = useTaskStore()

defineEmits(['open-modal'])

const tabs = [
  { key: 'todo', label: 'Todo', badgeClass: 'bg-success' },
  { key: 'in-progress', label: 'In Progress', badgeClass: 'bg-danger' },
  { key: 'completed', label: 'Completed', badgeClass: 'bg-secondary' }
]

function getCount(key) {
  const counts = {
    'todo': store.todoCount,
    'in-progress': store.inProgressCount,
    'completed': store.completedCount
  }
  return counts[key] ?? 0
}
</script>

<template>
  <nav class="navbar navbar-expand-md navbar-dark bg-dark" role="navigation" aria-label="Main navigation">
    <div class="container-fluid">
      <span class="navbar-brand fw-bold">My Tasker!</span>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
        aria-controls="mainNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="mainNav" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto" role="tablist">
          <li v-for="tab in tabs" :key="tab.key" class="nav-item" role="presentation">
            <button
              class="nav-link btn btn-link"
              :class="{ active: store.activeTab === tab.key }"
              role="tab"
              :aria-selected="store.activeTab === tab.key"
              @click="store.setActiveTab(tab.key)"
            >
              {{ tab.label }}
              <span class="badge rounded-pill ms-1" :class="tab.badgeClass">
                {{ getCount(tab.key) }}
              </span>
            </button>
          </li>
        </ul>

        <div class="d-flex gap-2">
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-link {
  cursor: pointer;
}
</style>
