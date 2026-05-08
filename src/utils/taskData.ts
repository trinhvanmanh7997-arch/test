import type { Task } from '../types/Task'

const statuses: Task['status'][] = ['todo', 'in_progress', 'done']
const priorities: Task['priority'][] = ['low', 'medium', 'high']
const assignees = ['An', 'Binh', 'Chi', 'Dung', 'Huy', 'Khanh', 'Minh', 'Nam', 'Trang', 'Vy']
const tagGroups = [
  ['frontend', 'urgent'],
  ['backend'],
  ['design', 'review'],
  ['meeting'],
  ['qa'],
  ['ops', 'hotfix'],
  ['research'],
  ['mobile'],
]

export const mockTasks: Task[] = Array.from({ length: 24 }, (_, index) => {
  const createdAt = new Date(2026, 3, 10 + index, 8 + (index % 6), 15).toISOString()
  const dueDate =
    index % 5 === 0 ? undefined : new Date(2026, 4, 10 + (index % 12), 17, 0).toISOString()

  return {
    id: `task-${index + 1}`,
    title: `Task ${index + 1} - ${['Landing page', 'API sync', 'Fix bug', 'Weekly report'][index % 4]}`,
    description:
      index % 3 === 0
        ? `Nhiem vu noi bo ${index + 1} can duoc theo doi trong sprint hien tai.`
        : undefined,
    status: statuses[index % statuses.length],
    priority: priorities[(index + 1) % priorities.length],
    assignee: assignees[index % assignees.length],
    dueDate,
    createdAt,
    tags: tagGroups[index % tagGroups.length],
  }
})
