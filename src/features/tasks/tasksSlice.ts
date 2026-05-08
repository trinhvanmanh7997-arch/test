import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import { mockTasks } from '../../utils/taskData'
import { defaultFilters } from '../../utils/queryParams'
import type { Task, TaskFilters, TaskPagination, TaskSorterState } from '../../types/Task'

export interface TaskState {
  items: Task[]
  filters: TaskFilters
  pagination: TaskPagination
  sorter: TaskSorterState
}

const initialState: TaskState = {
  items: mockTasks,
  filters: defaultFilters,
  pagination: {
    currentPage: 1,
    pageSize: 10,
  },
  sorter: {
    field: null,
    order: null,
  },
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action: PayloadAction<Task>) => {
        state.items.unshift(action.payload)
      },
      prepare: (task: Omit<Task, 'id' | 'createdAt'>) => ({
        payload: {
          ...task,
          id: nanoid(),
          createdAt: new Date().toISOString(),
        },
      }),
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      state.items = state.items.map((task) => (task.id === action.payload.id ? action.payload : task))
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((task) => task.id !== action.payload)
    },
    deleteManyTasks: (state, action: PayloadAction<string[]>) => {
      const ids = new Set(action.payload)
      state.items = state.items.filter((task) => !ids.has(task.id))
    },
    updateTaskStatus: (
      state,
      action: PayloadAction<{ id: string; status: Task['status'] }>,
    ) => {
      const task = state.items.find((item) => item.id === action.payload.id)
      if (task) {
        task.status = action.payload.status
      }
    },
    setFilter: (state, action: PayloadAction<Partial<TaskFilters>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      }
      state.pagination.currentPage = 1
    },
    resetFilters: (state) => {
      state.filters = defaultFilters
      state.pagination.currentPage = 1
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.currentPage = action.payload
    },
    setSorter: (state, action: PayloadAction<TaskSorterState>) => {
      state.sorter = action.payload
      state.pagination.currentPage = 1
    },
  },
})

export const {
  addTask,
  updateTask,
  deleteTask,
  deleteManyTasks,
  updateTaskStatus,
  setFilter,
  resetFilters,
  setPage,
  setSorter,
} = tasksSlice.actions

export default tasksSlice.reducer
