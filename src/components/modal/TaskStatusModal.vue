<template>
  <div class="modal-backdrop">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Update Status</h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>
        <div class="modal-body">
          <label for="status" class="form-label">Select Status</label>
          <select v-model="selectedStatus" class="form-select">
            <option 
              v-for="status in statusList" 
              :key="status" 
              :value="status" 
              :disabled="status === props.task.status">
                {{ formatStatus(status) }}
            </option>
          </select>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" @click="$emit('close')">Cancel</button>
          <button class="btn btn-primary" @click="updateStatus" :disabled="!isStatusChanged">Update</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTaskStore } from '@/store/taskStore'
import { formatStatus } from '@/util/formatter'

const props = defineProps({
  task: Object
})

const emit = defineEmits(['close', 'updated'])

const taskStore = useTaskStore()
const selectedStatus = ref(props.task.status)
const statusList = taskStore.statusList
const isStatusChanged = computed(() => selectedStatus.value !== props.task.status)

const updateStatus = async () => {
  await taskStore.updateTaskStatus({ id: props.task.id, status: selectedStatus.value })
  emit('updated')
  emit('close')
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}
.modal-dialog {
  background: white;
  padding: 1rem;
  border-radius: 0.5rem;
  max-width: 500px;
  width: 100%;
}
.modal-footer{
  padding: 1rem;
}
</style>
