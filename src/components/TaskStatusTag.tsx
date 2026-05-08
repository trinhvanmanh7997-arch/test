import { Tag } from 'antd'
import type { Task } from '../types/Task'
import { statusMeta } from '../utils/taskHelpers'

interface TaskStatusTagProps {
  status: Task['status']
}

export const TaskStatusTag = ({ status }: TaskStatusTagProps) => {
  const meta = statusMeta[status]

  return <Tag color={meta.color}>{meta.label}</Tag>
}
