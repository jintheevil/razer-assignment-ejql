<script setup>
import { ref, onMounted } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import AppNavbar from '@/components/AppNavbar.vue'
import TaskGrid from '@/components/TaskGrid.vue'
import CompanyNews from '@/components/CompanyNews.vue'
import AddTaskModal from '@/components/AddTaskModal.vue'

const store = useTaskStore()
const showModal = ref(false)

onMounted(() => {
  store.fetchTasksFromAPI()
})
</script>

<template>
  <div class="min-vh-100 bg-light">
    <a href="#main-content" class="visually-hidden-focusable">Skip to main content</a>

    <AppNavbar @open-modal="showModal = true" />

    <main class="container-fluid px-3 px-md-4 py-4">
      <TaskGrid @open-modal="showModal = true" />
      <CompanyNews />
    </main>

    <AddTaskModal v-model="showModal" />
  </div>
</template>
