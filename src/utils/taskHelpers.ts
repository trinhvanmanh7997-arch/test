import dayjs from 'dayjs'
import type { Task } from '../types/Task'

export const statusMeta: Record<Task['status'], { color: string; label: string }> = {
  todo: { color: 'default', label: 'Todo' },
  in_progress: { color: 'processing', label: 'In Progress' },
  done: { color: 'success', label: 'Done' },
}

export const priorityMeta: Record<Task['priority'], { color: string; label: string; rank: number }> = {
  low: { color: 'success', label: 'Low', rank: 1 },
  medium: { color: 'warning', label: 'Medium', rank: 2 },
  high: { color: 'error', label: 'High', rank: 3 },
}

export const statusOptions = Object.entries(statusMeta).map(([value, meta]) => ({
  value,
  label: meta.label,
}))

export const priorityOptions = Object.entries(priorityMeta).map(([value, meta]) => ({
  value,
  label: meta.label,
}))

export const formatDate = (value?: string) => {
  if (!value) {
    return '-'
  }

  return dayjs(value).format('DD/MM/YYYY')
}
