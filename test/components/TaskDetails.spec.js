// TaskDetails.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import TaskDetail from '@/components/TaskDetail.vue'
import { useTaskStore } from '@/store/taskStore'
import { createRouter, createWebHistory } from 'vue-router'

// Mock router
const router = createRouter({
  history: createWebHistory(),
  routes: [{ path: '/', component: { template: '<div>Home</div>' } }]
})

// Mock taskStore
vi.mock('@/store/taskStore', () => ({
  useTaskStore: vi.fn()
}))

const mockFetchTask = vi.fn()
const mockDeleteTask = vi.fn()

const createWrapper = async (storeOverrides = {}) => {
  useTaskStore.mockReturnValue({
    currentTask: null,
    isLoading: false,
    error: null,
    fetchTask: mockFetchTask,
    deleteTask: mockDeleteTask,
    ...storeOverrides
  })

  const wrapper = mount(TaskDetail, {
    global: {
      plugins: [router],
      stubs: ['router-link', 'TaskStatusModal']
    }
  })

  await router.isReady()
  await flushPromises()
  return wrapper
}

describe('TaskDetail.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows loading spinner when loading and no task', async () => {
    const wrapper = await createWrapper({ isLoading: true, currentTask: null })
    expect(wrapper.find('.spinner-border').exists()).toBe(true)
  })

  it('shows error message when error is present', async () => {
    const wrapper = await createWrapper({ error: 'Something went wrong' })
    expect(wrapper.text()).toContain('Something went wrong')
  })

  it('renders task details when task is available', async () => {
    const wrapper = await createWrapper({
      currentTask: {
        id: 1,
        title: 'Test Task',
        description: 'Test Description',
        status: 'pending',
        due: '2025-09-03'
      }
    })
    expect(wrapper.text()).toContain('Test Task')
    expect(wrapper.text()).toContain('Test Description')
  })

  it('shows "Task not found" when no task and not loading', async () => {
    const wrapper = await createWrapper({ currentTask: null, isLoading: false })
    expect(wrapper.text()).toContain('Task not found')
  })

  it('calls deleteTask and navigates on confirm', async () => {
    global.confirm = vi.fn(() => true)

    router.push({ path: '/task/123', params: { id: '123' } })
    await router.isReady()

    const wrapper = await createWrapper({
      currentTask: { id: '123', title: 'Test Task' }
    })

    await wrapper.find('.btn-danger').trigger('click')
    expect(mockDeleteTask).toHaveBeenCalledWith('123')
  })
})
