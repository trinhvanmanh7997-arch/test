import { Tag } from 'antd'
import type { Task } from '../types/Task'
import { priorityMeta } from '../utils/taskHelpers'

interface TaskPriorityTagProps {
  priority: Task['priority']
}

export const TaskPriorityTag = ({ priority }: TaskPriorityTagProps) => {
  const meta = priorityMeta[priority]

  return <Tag color={meta.color}>{meta.label}</Tag>
}
