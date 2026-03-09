import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import seedTasks from '@/data/tasks.json'
import seedNews from '@/data/news.json'

const STORAGE_KEY = 'razer-todos-state'

export const useTaskStore = defineStore('tasks', () => {
  // State
  const activeTab = ref('todo')
  const loading = ref(false)
  const error = ref(null)

  // Load from localStorage if available, otherwise use seed data
  const saved = localStorage.getItem(STORAGE_KEY)
  const parsed = saved ? JSON.parse(saved) : null
  const tasks = ref(parsed ? parsed.tasks : [...seedTasks])
  const news = ref(parsed ? parsed.news : [...seedNews])

  // Persistence
  watch([tasks, news], () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      tasks: tasks.value,
      news: news.value
    }))
  }, { deep: true })

  // Getters
  const todoCount = computed(() => tasks.value.filter(t => t.status === 'todo').length)
  const inProgressCount = computed(() => tasks.value.filter(t => t.status === 'in-progress').length)
  const completedCount = computed(() => tasks.value.filter(t => t.status === 'completed').length)
  const filteredTasks = computed(() => tasks.value.filter(t => t.status === activeTab.value))

  // Actions
  function setActiveTab(tab) {
    activeTab.value = tab
  }

  function addTask({ title, description, status }) {
    tasks.value.push({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: (description || '').trim(),
      status: status || 'todo',
      imageUrl: null,
      createdAt: new Date().toISOString()
    })
  }

  function startTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task && task.status === 'todo') task.status = 'in-progress'
  }

  function completeTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task && task.status === 'in-progress') task.status = 'completed'
  }

  function deleteTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  // REST API fetch
  async function fetchTasksFromAPI() {
    if (localStorage.getItem(STORAGE_KEY)) return
    loading.value = true
    try {
      const [taskRes, postRes] = await Promise.all([
        fetch('https://jsonplaceholder.typicode.com/todos?_limit=6'),
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=2')
      ])
      const apiTasks = await taskRes.json()
      const apiPosts = await postRes.json()

      tasks.value = apiTasks.map(t => ({
        id: 'task-' + t.id,
        title: t.title.charAt(0).toUpperCase() + t.title.slice(1),
        description: 'Task imported from API.',
        status: t.completed ? 'completed' : 'todo',
        imageUrl: null,
        createdAt: new Date().toISOString()
      }))

      news.value = apiPosts.map(p => ({
        id: 'news-' + p.id,
        headline: p.title.charAt(0).toUpperCase() + p.title.slice(1),
        summary: p.body,
        imageUrl: null
      }))
    } catch (e) {
      error.value = 'Failed to load from API, using local data.'
      tasks.value = [...seedTasks]
      news.value = [...seedNews]
    } finally {
      loading.value = false
    }
  }

  return {
    activeTab, loading, error,
    tasks, news,
    todoCount, inProgressCount, completedCount, filteredTasks,
    setActiveTab, addTask, startTask, completeTask, deleteTask,
    fetchTasksFromAPI
  }
})
