import { Card, Empty, List, Progress, Space, Statistic, Typography } from 'antd'
import { useAppSelector } from '../store/hooks'
import { selectRecentTasks, selectTaskStats } from '../store/selectors'
import { formatDate } from '../utils/taskHelpers'
import { TaskPriorityTag } from './TaskPriorityTag'
import { TaskStatusTag } from './TaskStatusTag'

interface DashboardPanelProps {
  isDarkMode: boolean
}

export const DashboardPanel = ({ isDarkMode }: DashboardPanelProps) => {
  const stats = useAppSelector(selectTaskStats)
  const recentTasks = useAppSelector(selectRecentTasks)

  const progressItems = [
    {
      key: 'todo',
      label: 'Todo',
      percent: stats.total === 0 ? 0 : Math.round((stats.todo / stats.total) * 100),
      strokeColor: '#d9d9d9',
    },
    {
      key: 'in_progress',
      label: 'In Progress',
      percent: stats.total === 0 ? 0 : Math.round((stats.inProgress / stats.total) * 100),
      strokeColor: '#1677ff',
    },
    {
      key: 'done',
      label: 'Done',
      percent: stats.total === 0 ? 0 : Math.round((stats.done / stats.total) * 100),
      strokeColor: '#52c41a',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card><Statistic title="Total Task" value={stats.total} /></Card>
        <Card><Statistic title="Todo" value={stats.todo} /></Card>
        <Card><Statistic title="In Progress" value={stats.inProgress} /></Card>
        <Card><Statistic title="Done" value={stats.done} /></Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <Card title="Status Progress">
          <Space direction="vertical" size="large" className="w-full">
            {progressItems.map((item) => (
              <div key={item.key}>
                <div
                  className={
                    isDarkMode
                      ? 'mb-2 flex items-center justify-between text-sm font-medium text-slate-300'
                      : 'mb-2 flex items-center justify-between text-sm font-medium text-slate-600'
                  }
                >
                  <span>{item.label}</span>
                  <span>{item.percent}%</span>
                </div>
                <Progress percent={item.percent} strokeColor={item.strokeColor} showInfo={false} />
              </div>
            ))}
          </Space>
        </Card>

        <Card title="5 Task Gan Nhat">
          {recentTasks.length === 0 ? (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Chua co task" />
          ) : (
            <List
              dataSource={recentTasks}
              renderItem={(task) => (
                <List.Item>
                  <div className="flex w-full flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <Typography.Text strong>{task.title}</Typography.Text>
                      <div className={isDarkMode ? 'mt-1 text-xs text-slate-400' : 'mt-1 text-xs text-slate-500'}>
                        Created {formatDate(task.createdAt)}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <TaskStatusTag status={task.status} />
                      <TaskPriorityTag priority={task.priority} />
                    </div>
                  </div>
                </List.Item>
              )}
            />
          )}
        </Card>
      </div>
    </div>
  )
}
