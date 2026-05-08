import { Button, Card, Empty, Modal, Select, Space, Table, Typography } from 'antd'
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table'
import type { FilterValue, SorterResult } from 'antd/es/table/interface'
import { useMemo, useState } from 'react'
import {
  addTask,
  deleteManyTasks,
  deleteTask,
  setPage,
  setSorter,
  updateTask,
  updateTaskStatus,
} from '../features/tasks/tasksSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  selectFilteredTasks,
  selectPaginatedTasks,
  selectTaskPagination,
  selectTaskSorter,
} from '../store/selectors'
import type { Task } from '../types/Task'
import { formatDate, statusOptions } from '../utils/taskHelpers'
import { TaskFilters } from './TaskFilters'
import { TaskFormModal } from './TaskFormModal'
import { TaskPriorityTag } from './TaskPriorityTag'

interface TasksPanelProps {
  isDarkMode: boolean
}

export const TasksPanel = ({ isDarkMode }: TasksPanelProps) => {
  const dispatch = useAppDispatch()
  const paginatedTasks = useAppSelector(selectPaginatedTasks)
  const filteredTasks = useAppSelector(selectFilteredTasks)
  const pagination = useAppSelector(selectTaskPagination)
  const sorterState = useAppSelector(selectTaskSorter)
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [editingTask, setEditingTask] = useState<Task | undefined>()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingTask(undefined)
  }

  const handleDelete = (taskId: string) => {
    Modal.confirm({
      title: 'Xoa task nay?',
      content: 'Hanh dong nay khong the hoan tac.',
      okText: 'Xoa',
      okButtonProps: { danger: true },
      cancelText: 'Huy',
      onOk: () => dispatch(deleteTask(taskId)),
    })
  }

  const handleBulkDelete = () => {
    Modal.confirm({
      title: `Xoa ${selectedRowKeys.length} task da chon?`,
      content: 'Danh sach se duoc cap nhat ngay sau khi xoa.',
      okText: 'Xoa hang loat',
      okButtonProps: { danger: true },
      cancelText: 'Huy',
      onOk: () => {
        dispatch(deleteManyTasks(selectedRowKeys as string[]))
        setSelectedRowKeys([])
      },
    })
  }

  const columns = useMemo<ColumnsType<Task>>(
    () => [
      {
        title: 'Tieu De',
        dataIndex: 'title',
        key: 'title',
        sorter: true,
        sortOrder: sorterState.field === 'title' ? sorterState.order : null,
        render: (_, task) => (
          <div className="min-w-[220px]">
            <Typography.Text strong>{task.title}</Typography.Text>
            <div className={isDarkMode ? 'mt-1 text-xs text-slate-400' : 'mt-1 text-xs text-slate-500'}>
              {task.description || 'Khong co mo ta'}
            </div>
          </div>
        ),
      },
      {
        title: 'Trang Thai',
        dataIndex: 'status',
        key: 'status',
        render: (status: Task['status'], task) => (
          <Select
            className="min-w-[148px]"
            options={statusOptions}
            value={status}
            onChange={(value) => dispatch(updateTaskStatus({ id: task.id, status: value }))}
          />
        ),
      },
      {
        title: 'Do Uu Tien',
        dataIndex: 'priority',
        key: 'priority',
        sorter: true,
        sortOrder: sorterState.field === 'priority' ? sorterState.order : null,
        render: (priority: Task['priority']) => <TaskPriorityTag priority={priority} />,
      },
      {
        title: 'Nguoi Duoc Giao',
        dataIndex: 'assignee',
        key: 'assignee',
        render: (assignee?: string) => assignee || '-',
      },
      {
        title: 'Han Chot',
        dataIndex: 'dueDate',
        key: 'dueDate',
        sorter: true,
        sortOrder: sorterState.field === 'dueDate' ? sorterState.order : null,
        render: (dueDate?: string) => formatDate(dueDate),
      },
      {
        title: 'Hanh Dong',
        key: 'actions',
        render: (_, task) => (
          <Space wrap>
            <Button
              onClick={() => {
                setEditingTask(task)
                setIsModalOpen(true)
              }}
            >
              Edit
            </Button>
            <Button danger onClick={() => handleDelete(task.id)}>
              Delete
            </Button>
          </Space>
        ),
      },
    ],
    [dispatch, isDarkMode, sorterState],
  )

  const paginationConfig: TablePaginationConfig = {
    current: pagination.currentPage,
    pageSize: pagination.pageSize,
    total: filteredTasks.length,
    showSizeChanger: false,
    showTotal: (total) => `Tong ${total} ban ghi`,
    onChange: (page) => dispatch(setPage(page)),
  }

  const handleTableChange = (
    nextPagination: TablePaginationConfig,
    _: Record<string, FilterValue | null>,
    sorter: SorterResult<Task> | SorterResult<Task>[],
  ) => {
    dispatch(setPage(nextPagination.current ?? 1))

    if (Array.isArray(sorter)) {
      return
    }

    const field = sorter.field
    const order = sorter.order ?? null

    if (field === 'title' || field === 'dueDate' || field === 'priority') {
      dispatch(
        setSorter({
          field,
          order,
        }),
      )
      return
    }

    dispatch(
      setSorter({
        field: null,
        order: null,
      }),
    )
  }

  return (
    <div className="space-y-4">
      <Card
        title="Danh Sach Task"
        extra={
          <Space wrap>
            <Button
              onClick={() => {
                setEditingTask(undefined)
                setIsModalOpen(true)
              }}
              type="primary"
            >
              Them Moi
            </Button>
            <Button danger disabled={selectedRowKeys.length === 0} onClick={handleBulkDelete}>
              Xoa Da Chon
            </Button>
          </Space>
        }
      >
        <div className="space-y-4">
          <TaskFilters />

          <Table<Task>
            rowKey="id"
            columns={columns}
            dataSource={paginatedTasks}
            pagination={paginationConfig}
            rowSelection={{
              selectedRowKeys,
              onChange: setSelectedRowKeys,
            }}
            onChange={handleTableChange}
            locale={{
              emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Khong co task phu hop" />,
            }}
            scroll={{ x: 1100 }}
          />
        </div>
      </Card>

      <TaskFormModal
        open={isModalOpen}
        task={editingTask}
        onCancel={closeModal}
        onSubmit={(values) => {
          if ('id' in values) {
            dispatch(updateTask(values))
          } else {
            dispatch(addTask(values))
          }
          closeModal()
        }}
      />
    </div>
  )
}
