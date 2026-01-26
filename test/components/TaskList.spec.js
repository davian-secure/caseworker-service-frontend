// TaskList.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import TaskList from '@/components/TaskList.vue'
import { useTaskStore } from '@/store/taskStore'


vi.mock('@/store/taskStore', () => ({
  useTaskStore: vi.fn()
}))

const mockFetchTasks = vi.fn()
const mockDeleteTask = vi.fn()

const defaultStore = {
  tasks: [
    { id: 1, title: 'Test Task', description: 'Desc', status: 'pending', due: '2025-09-03' }
  ],
  isLoading: false,
  currentPage: 0,
  totalPages: 2,
  searchByTitle: '',
  searchByStatus: '',
  sortBy: '',
  sortOrder: 'ASC',
  statusList: ['pending', 'completed'],
  fetchTasks: mockFetchTasks,
  deleteTask: mockDeleteTask
}

const createWrapper = async (storeOverrides = {}) => {
  useTaskStore.mockReturnValue({ ...defaultStore, ...storeOverrides })

  const wrapper = mount(TaskList, {
    global: {
      stubs: ['TaskCreateModal', 'TaskStatusModal']
    }
  })

  await flushPromises()
  return wrapper
}

describe('TaskList.vue', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders task list correctly', async () => {
    const wrapper = await createWrapper()
    expect(wrapper.text()).toContain('Test Task')
    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
  })

  it('shows loading state when isLoading is true', async () => {
    const wrapper = await createWrapper({ isLoading: true, tasks: [] })
    expect(wrapper.text()).toContain('Loading tasks...')
  })

  it('calls fetchTasks on search input', async () => {
    const wrapper = await createWrapper()
    const input = wrapper.find('input[type="text"]')
    await input.setValue('New search')
    await input.trigger('input')
    await flushPromises()
    expect(mockFetchTasks).toHaveBeenCalled()
  })

  it('opens filter dropdown on button click', async () => {
    const wrapper = await createWrapper()
    await wrapper.find('.toggle-filter').trigger('click')
    expect(wrapper.find('.hide-filter').exists()).toBe(true)
  })

  // it('opens create modal on button click', async () => {
  //   const wrapper = await createWrapper()
  //   await wrapper.find('button.btn-outline-secondary span:contains("Create")').trigger('click')
  //   expect(wrapper.vm.showModal).toBe(true)
  // })

  // it('calls deleteTask when delete button is confirmed', async () => {
  //   global.confirm = vi.fn(() => true)
  //   const wrapper = await createWrapper()
  //   await wrapper.find('button.btn-sm.btn-outline-secondary i.fas.fa-trash-alt').trigger('click')
  //   expect(mockDeleteTask).toHaveBeenCalledWith(1)
  // })

  // it('disables previous button on first page', async () => {
  //   const wrapper = await createWrapper({ currentPage: 0 })
  //   expect(wrapper.find('button:contains("← Previous")').attributes('disabled')).toBeDefined()
  // })

  // it('disables next button on last page', async () => {
  //   const wrapper = await createWrapper({ currentPage: 2, totalPages: 2 })
  //   expect(wrapper.find('button:contains("Next →")').attributes('disabled')).toBeDefined()
  // })
})
