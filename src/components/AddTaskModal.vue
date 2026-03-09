<script setup>
import { ref, watch, nextTick } from 'vue'
import { useTaskStore } from '@/stores/taskStore'

const props = defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue'])
const store = useTaskStore()

const form = ref({ title: '', description: '', status: 'todo' })
const titleError = ref(false)
const titleInput = ref(null)

watch(() => props.modelValue, async (open) => {
  if (open) {
    form.value = { title: '', description: '', status: 'todo' }
    titleError.value = false
    await nextTick()
    titleInput.value?.focus()
  }
})

function submit() {
  if (!form.value.title.trim()) {
    titleError.value = true
    return
  }
  store.addTask(form.value)
  close()
}

function close() {
  emit('update:modelValue', false)
}

function onKeydown(e) {
  if (e.key === 'Escape') close()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="modal fade show d-block"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="addTaskModalTitle"
      @click.self="close"
      @keydown="onKeydown"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 id="addTaskModalTitle" class="modal-title">Add New Task</h5>
            <button type="button" class="btn-close" aria-label="Close" @click="close"></button>
          </div>

          <form @submit.prevent="submit">
            <div class="modal-body">
              <div class="mb-3">
                <label for="taskTitle" class="form-label">Title <span class="text-danger">*</span></label>
                <input
                  id="taskTitle"
                  ref="titleInput"
                  v-model="form.title"
                  class="form-control"
                  :class="{ 'is-invalid': titleError }"
                  placeholder="Task title"
                  @input="titleError = false"
                />
                <div v-if="titleError" class="invalid-feedback" role="alert">
                  Title is required.
                </div>
              </div>

              <div class="mb-3">
                <label for="taskDescription" class="form-label">Description</label>
                <textarea
                  id="taskDescription"
                  v-model="form.description"
                  class="form-control"
                  rows="3"
                  placeholder="Optional details..."
                ></textarea>
              </div>

              <div class="mb-3">
                <label for="taskStatus" class="form-label">Status</label>
                <select id="taskStatus" v-model="form.status" class="form-select">
                  <option value="todo">To-Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" @click="close">Cancel</button>
              <button type="submit" class="btn btn-success">Add Task</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <div v-if="modelValue" class="modal-backdrop fade show"></div>
  </Teleport>
</template>
