export interface Task {
  id: string
  title: string
  description?: string
  status: 'todo' | 'in_progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  assignee?: string
  dueDate?: string
  createdAt: string
  tags?: string[]
}

export interface TaskFilters {
  searchText: string
  status: Task['status'][]
  priority?: Task['priority']
  dateRange: [string | null, string | null] | null
}

export interface TaskPagination {
  currentPage: number
  pageSize: number
}

export interface TaskSorterState {
  field: 'title' | 'dueDate' | 'priority' | null
  order: 'ascend' | 'descend' | null
}
