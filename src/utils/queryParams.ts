import type { TaskFilters } from '../types/Task'

export const defaultFilters: TaskFilters = {
  searchText: '',
  status: [],
  priority: undefined,
  dateRange: null,
}

export const readFiltersFromUrl = (): Partial<TaskFilters> => {
  const params = new URLSearchParams(window.location.search)
  const searchText = params.get('search') ?? ''
  const status = params.get('status')?.split(',').filter(Boolean) ?? []
  const priority = params.get('priority') ?? undefined
  const from = params.get('from')
  const to = params.get('to')

  return {
    searchText,
    status: status as TaskFilters['status'],
    priority: priority as TaskFilters['priority'],
    dateRange: from || to ? [from ?? null, to ?? null] : null,
  }
}

export const writeFiltersToUrl = (filters: TaskFilters) => {
  const params = new URLSearchParams()

  if (filters.searchText) {
    params.set('search', filters.searchText)
  }

  if (filters.status.length > 0) {
    params.set('status', filters.status.join(','))
  }

  if (filters.priority) {
    params.set('priority', filters.priority)
  }

  if (filters.dateRange?.[0]) {
    params.set('from', filters.dateRange[0])
  }

  if (filters.dateRange?.[1]) {
    params.set('to', filters.dateRange[1])
  }

  const query = params.toString()
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname
  window.history.replaceState({}, '', nextUrl)
}
