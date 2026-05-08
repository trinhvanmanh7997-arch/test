import { createSelector } from '@reduxjs/toolkit'
import dayjs from 'dayjs'
import type { RootState } from './store'
import { priorityMeta } from '../utils/taskHelpers'

const selectTasksState = (state: RootState) => state.tasks

export const selectAllTasks = createSelector([selectTasksState], (tasksState) => tasksState.items)

export const selectTaskFilters = createSelector([selectTasksState], (tasksState) => tasksState.filters)

export const selectTaskPagination = createSelector(
  [selectTasksState],
  (tasksState) => tasksState.pagination,
)

export const selectTaskSorter = createSelector([selectTasksState], (tasksState) => tasksState.sorter)

export const selectFilteredTasks = createSelector(
  [selectAllTasks, selectTaskFilters, selectTaskSorter],
  (items, filters, sorter) => {
    const filteredItems = items.filter((task) => {
      const matchesSearch = task.title.toLowerCase().includes(filters.searchText.toLowerCase())
      const matchesStatus = filters.status.length === 0 || filters.status.includes(task.status)
      const matchesPriority = !filters.priority || task.priority === filters.priority

      const dueDate = task.dueDate ? dayjs(task.dueDate) : null
      const from = filters.dateRange?.[0] ? dayjs(filters.dateRange[0]) : null
      const to = filters.dateRange?.[1] ? dayjs(filters.dateRange[1]) : null

      const matchesDateRange =
        !from && !to
          ? true
          : !!dueDate &&
            (!from || dueDate.isSame(from, 'day') || dueDate.isAfter(from, 'day')) &&
            (!to || dueDate.isSame(to, 'day') || dueDate.isBefore(to, 'day'))

      return matchesSearch && matchesStatus && matchesPriority && matchesDateRange
    })

    if (!sorter.field || !sorter.order) {
      return filteredItems
    }

    return [...filteredItems].sort((first, second) => {
      let result = 0

      if (sorter.field === 'title') {
        result = first.title.localeCompare(second.title)
      }

      if (sorter.field === 'dueDate') {
        const firstDate = first.dueDate ? dayjs(first.dueDate).valueOf() : Number.MAX_SAFE_INTEGER
        const secondDate = second.dueDate ? dayjs(second.dueDate).valueOf() : Number.MAX_SAFE_INTEGER
        result = firstDate - secondDate
      }

      if (sorter.field === 'priority') {
        result = priorityMeta[first.priority].rank - priorityMeta[second.priority].rank
      }

      return sorter.order === 'ascend' ? result : -result
    })
  },
)

export const selectPaginatedTasks = createSelector(
  [selectFilteredTasks, selectTaskPagination],
  (tasks, pagination) => {
    const startIndex = (pagination.currentPage - 1) * pagination.pageSize
    return tasks.slice(startIndex, startIndex + pagination.pageSize)
  },
)

export const selectTaskStats = createSelector([selectAllTasks], (items) => ({
  total: items.length,
  todo: items.filter((task) => task.status === 'todo').length,
  inProgress: items.filter((task) => task.status === 'in_progress').length,
  done: items.filter((task) => task.status === 'done').length,
}))

export const selectRecentTasks = createSelector([selectAllTasks], (items) =>
  [...items]
    .sort((first, second) => dayjs(second.createdAt).valueOf() - dayjs(first.createdAt).valueOf())
    .slice(0, 5),
)
