import { DatePicker, Form, Input, Modal, Radio, Select } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useEffect } from 'react'
import type { Task } from '../types/Task'
import { priorityOptions, statusOptions } from '../utils/taskHelpers'

const { TextArea } = Input

interface TaskFormValues {
  title: string
  description?: string
  status: Task['status']
  priority: Task['priority']
  assignee?: string
  dueDate?: Dayjs
  tags?: string[]
}

interface TaskFormModalProps {
  open: boolean
  task?: Task
  onCancel: () => void
  onSubmit: (values: Omit<Task, 'id' | 'createdAt'> | Task) => void
}

export const TaskFormModal = ({ open, task, onCancel, onSubmit }: TaskFormModalProps) => {
  const [form] = Form.useForm<TaskFormValues>()

  useEffect(() => {
    if (!open) {
      return
    }

    form.setFieldsValue({
      title: task?.title ?? '',
      description: task?.description,
      status: task?.status ?? 'todo',
      priority: task?.priority ?? 'medium',
      assignee: task?.assignee,
      dueDate: task?.dueDate ? dayjs(task.dueDate) : undefined,
      tags: task?.tags ?? [],
    })
  }, [form, open, task])

  const handleOk = async () => {
    const values = await form.validateFields()
    const payload = {
      title: values.title,
      description: values.description?.trim() || undefined,
      status: values.status,
      priority: values.priority,
      assignee: values.assignee?.trim() || undefined,
      dueDate: values.dueDate?.toISOString(),
      tags: values.tags?.length ? values.tags : undefined,
    }

    if (task) {
      onSubmit({
        ...task,
        ...payload,
      })
      return
    }

    onSubmit(payload)
  }

  return (
    <Modal
      open={open}
      title={task ? 'Chinh Sua Task' : 'Them Moi Task'}
      okText={task ? 'Luu' : 'Tao'}
      cancelText="Huy"
      onCancel={onCancel}
      onOk={handleOk}
      destroyOnHidden
    >
      <Form form={form} layout="vertical" initialValues={{ status: 'todo', priority: 'medium', tags: [] }}>
        <Form.Item
          label="Tieu De"
          name="title"
          rules={[
            { required: true, message: 'Vui long nhap tieu de' },
            { min: 3, message: 'Tieu de toi thieu 3 ky tu' },
          ]}
        >
          <Input placeholder="Nhap tieu de task" />
        </Form.Item>

        <Form.Item label="Mo Ta" name="description">
          <TextArea rows={4} placeholder="Mo ta ngan" />
        </Form.Item>

        <Form.Item label="Trang Thai" name="status" rules={[{ required: true, message: 'Vui long chon trang thai' }]}>
          <Select options={statusOptions} />
        </Form.Item>

        <Form.Item label="Do Uu Tien" name="priority" rules={[{ required: true, message: 'Vui long chon do uu tien' }]}>
          <Radio.Group
            options={priorityOptions}
            optionType="button"
            buttonStyle="solid"
            className="flex flex-wrap gap-2"
          />
        </Form.Item>

        <Form.Item label="Nguoi Duoc Giao" name="assignee">
          <Input placeholder="Ten nguoi phu trach" />
        </Form.Item>

        <Form.Item label="Han Chot" name="dueDate">
          <DatePicker className="w-full" format="DD/MM/YYYY" />
        </Form.Item>

        <Form.Item label="Tags" name="tags">
          <Select mode="tags" tokenSeparators={[',']} placeholder="Nhap tag va nhan Enter" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
