import {
  Badge,
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  Modal,
  Popconfirm,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tabs,
  Tag,
  Typography,
  message,
} from 'antd';
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import moment, { Moment } from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { DragDropContext, Draggable, Droppable, DropResult } from 'react-beautiful-dnd';
import type { ColumnsType } from 'antd/es/table';

const { Text, Title } = Typography;
const { TabPane } = Tabs;

type TaskStatus = 'todo' | 'doing' | 'done';
type TaskPriority = 'high' | 'medium' | 'low';

interface TaskFormValues {
  name: string;
  description?: string;
  deadline: Moment;
  priority: TaskPriority;
  tag?: string;
}

interface TaskItem {
  id: string;
  name: string;
  description?: string;
  deadline: string;
  priority: TaskPriority;
  tag?: string;
  status: TaskStatus;
  createdAt: string;
}

const STORAGE_KEY = 'th09-kanban-tasks';

const statusLabels: Record<TaskStatus, string> = {
  todo: 'Cần làm',
  doing: 'Đang làm',
  done: 'Hoàn thành',
};

const priorityLabels: Record<TaskPriority, string> = {
  high: 'Cao',
  medium: 'Trung bình',
  low: 'Thấp',
};

const priorityColors: Record<TaskPriority, string> = {
  high: 'red',
  medium: 'gold',
  low: 'green',
};

const statusColors: Record<TaskStatus, string> = {
  todo: 'default',
  doing: 'processing',
  done: 'success',
};

const initialTasks: TaskItem[] = [
  {
    id: 'task-1',
    name: 'Hoàn thiện giao diện Kanban',
    description: 'Tạo 3 cột và kéo thả task giữa các trạng thái.',
    deadline: moment().add(1, 'day').format('YYYY-MM-DD'),
    priority: 'high',
    tag: 'UI',
    status: 'doing',
    createdAt: moment().subtract(2, 'day').toISOString(),
  },
  {
    id: 'task-2',
    name: 'Kiểm tra lưu localStorage',
    description: 'Refresh trang vẫn giữ nguyên danh sách công việc.',
    deadline: moment().format('YYYY-MM-DD'),
    priority: 'medium',
    tag: 'Storage',
    status: 'todo',
    createdAt: moment().subtract(1, 'day').toISOString(),
  },
  {
    id: 'task-3',
    name: 'Nộp link repo GitHub',
    description: 'Paste link repo và mời tài khoản giảng viên.',
    deadline: moment().subtract(1, 'day').format('YYYY-MM-DD'),
    priority: 'low',
    tag: 'Bài tập',
    status: 'done',
    createdAt: moment().subtract(3, 'day').toISOString(),
  },
];

const isOverdue = (task: TaskItem) => task.status !== 'done' && moment(task.deadline).isBefore(moment(), 'day');

export default function TH09TaskManager() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<TaskStatus | undefined>();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [storageReady, setStorageReady] = useState(false);
  const [form] = Form.useForm<TaskFormValues>();

  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
        setStorageReady(true);
        return;
      } catch {
        message.warning('Dữ liệu cũ không hợp lệ, đã tải dữ liệu mẫu.');
      }
    }
    setTasks(initialTasks);
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (storageReady) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }
  }, [storageReady, tasks]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((task) => task.status === 'done').length,
      overdue: tasks.filter(isOverdue).length,
    }),
    [tasks],
  );

  const filteredTasks = useMemo(() => {
    const searchText = keyword.trim().toLowerCase();
    return tasks.filter((task) => {
      const matchKeyword =
        !searchText ||
        task.name.toLowerCase().includes(searchText) ||
        task.description?.toLowerCase().includes(searchText) ||
        task.tag?.toLowerCase().includes(searchText);
      const matchStatus = !statusFilter || task.status === statusFilter;
      return matchKeyword && matchStatus;
    });
  }, [keyword, statusFilter, tasks]);

  const tasksByStatus = useMemo(
    () =>
      (['todo', 'doing', 'done'] as TaskStatus[]).reduce<Record<TaskStatus, TaskItem[]>>(
        (result, status) => {
          result[status] = tasks.filter((task) => task.status === status);
          return result;
        },
        { todo: [], doing: [], done: [] },
      ),
    [tasks],
  );

  const openCreateModal = () => {
    setEditingTask(null);
    form.resetFields();
    form.setFieldsValue({ priority: 'medium' });
    setModalVisible(true);
  };

  const openEditModal = (task: TaskItem) => {
    setEditingTask(task);
    form.setFieldsValue({
      name: task.name,
      description: task.description,
      deadline: moment(task.deadline),
      priority: task.priority,
      tag: task.tag,
    });
    setModalVisible(true);
  };

  const saveTask = async () => {
    const values = await form.validateFields();
    if (editingTask) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                ...values,
                deadline: values.deadline.format('YYYY-MM-DD'),
              }
            : task,
        ),
      );
      message.success('Đã cập nhật task');
    } else {
      const newTask: TaskItem = {
        id: `task-${Date.now()}`,
        name: values.name,
        description: values.description,
        deadline: values.deadline.format('YYYY-MM-DD'),
        priority: values.priority,
        tag: values.tag,
        status: 'todo',
        createdAt: moment().toISOString(),
      };
      setTasks((currentTasks) => [newTask, ...currentTasks]);
      message.success('Đã thêm task');
    }
    setModalVisible(false);
    form.resetFields();
  };

  const removeTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const destinationStatus = result.destination.droppableId as TaskStatus;
    const sourceStatus = result.source.droppableId as TaskStatus;
    const sourceTasks = tasksByStatus[sourceStatus];
    const movedTask = sourceTasks[result.source.index];

    if (!movedTask) {
      return;
    }

    const groupedTasks = {
      ...tasksByStatus,
      [sourceStatus]: [...tasksByStatus[sourceStatus]],
      [destinationStatus]: [...tasksByStatus[destinationStatus]],
    };

    groupedTasks[sourceStatus].splice(result.source.index, 1);
    groupedTasks[destinationStatus].splice(result.destination.index, 0, {
      ...movedTask,
      status: destinationStatus,
    });

    setTasks([...groupedTasks.todo, ...groupedTasks.doing, ...groupedTasks.done]);
  };

  const tableColumns: ColumnsType<TaskItem> = [
    {
      title: 'Tên task',
      dataIndex: 'name',
      render: (name: string, record: TaskItem) => (
        <Space direction="vertical" size={0}>
          <Text strong>{name}</Text>
          {record.description && <Text type="secondary">{record.description}</Text>}
        </Space>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      width: 140,
      render: (status: TaskStatus) => <Badge status={statusColors[status] as any} text={statusLabels[status]} />,
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      width: 140,
      sorter: (a: TaskItem, b: TaskItem) => moment(a.deadline).valueOf() - moment(b.deadline).valueOf(),
      render: (deadline: string, record: TaskItem) => (
        <Text type={isOverdue(record) ? 'danger' : undefined}>{moment(deadline).format('DD/MM/YYYY')}</Text>
      ),
    },
    {
      title: 'Ưu tiên',
      dataIndex: 'priority',
      width: 130,
      render: (priority: TaskPriority) => <Tag color={priorityColors[priority]}>{priorityLabels[priority]}</Tag>,
    },
    {
      title: 'Tag',
      dataIndex: 'tag',
      width: 130,
      render: (tag?: string) => (tag ? <Tag>{tag}</Tag> : <Text type="secondary">-</Text>),
    },
    {
      title: 'Thao tác',
      width: 120,
      render: (_: unknown, record: TaskItem) => (
        <Space>
          <Button icon={<EditOutlined />} size="small" onClick={() => openEditModal(record)} />
          <Popconfirm title="Xóa task này?" onConfirm={() => removeTask(record.id)}>
            <Button danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }} align="center">
        <Title level={3} style={{ margin: 0 }}>
          TH09 - Quản lý công việc cá nhân
        </Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
          Thêm task
        </Button>
      </Space>

      <Tabs defaultActiveKey="dashboard">
        <TabPane tab="Dashboard" key="dashboard">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Card>
                <Statistic title="Tổng số task" value={stats.total} prefix={<UnorderedListOutlined />} />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Statistic title="Task hoàn thành" value={stats.completed} prefix={<CheckCircleOutlined />} />
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card>
                <Statistic title="Task quá hạn" value={stats.overdue} prefix={<ClockCircleOutlined />} valueStyle={{ color: '#cf1322' }} />
              </Card>
            </Col>
          </Row>
        </TabPane>

        <TabPane tab="Kanban Board" key="kanban">
          <DragDropContext onDragEnd={handleDragEnd}>
            <Row gutter={[16, 16]}>
              {(['todo', 'doing', 'done'] as TaskStatus[]).map((status) => (
                <Col xs={24} lg={8} key={status}>
                  <div
                    style={{
                      minHeight: 420,
                      background: '#f5f7fb',
                      border: '1px solid #e5e7eb',
                      borderRadius: 6,
                      padding: 12,
                    }}
                  >
                    <Text strong style={{ display: 'block', marginBottom: 12 }}>
                      {statusLabels[status]} ({tasksByStatus[status].length})
                    </Text>
                    <Droppable droppableId={status}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          style={{
                            minHeight: 360,
                            background: snapshot.isDraggingOver ? '#e6f7ff' : 'transparent',
                            transition: 'background 0.2s',
                          }}
                        >
                          {tasksByStatus[status].map((task, index) => (
                            <Draggable draggableId={task.id} index={index} key={task.id}>
                              {(dragProvided) => (
                                <Card
                                  size="small"
                                  ref={dragProvided.innerRef}
                                  {...dragProvided.draggableProps}
                                  {...dragProvided.dragHandleProps}
                                  style={{ marginBottom: 12, ...dragProvided.draggableProps.style }}
                                  actions={[
                                    <EditOutlined key="edit" onClick={() => openEditModal(task)} />,
                                    <Popconfirm key="delete" title="Xóa task này?" onConfirm={() => removeTask(task.id)}>
                                      <DeleteOutlined />
                                    </Popconfirm>,
                                  ]}
                                >
                                  <Space direction="vertical" size={6} style={{ width: '100%' }}>
                                    <Text strong>{task.name}</Text>
                                    {task.description && <Text type="secondary">{task.description}</Text>}
                                    <Space wrap>
                                      <Tag color={priorityColors[task.priority]}>{priorityLabels[task.priority]}</Tag>
                                      {task.tag && <Tag>{task.tag}</Tag>}
                                      <Text type={isOverdue(task) ? 'danger' : 'secondary'}>
                                        {moment(task.deadline).format('DD/MM/YYYY')}
                                      </Text>
                                    </Space>
                                  </Space>
                                </Card>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                </Col>
              ))}
            </Row>
          </DragDropContext>
        </TabPane>

        <TabPane tab="Danh sách task" key="list">
          <Space style={{ marginBottom: 16 }} wrap>
            <Input.Search
              allowClear
              placeholder="Tìm theo tên, mô tả, tag"
              style={{ width: 280 }}
              onChange={(event) => setKeyword(event.target.value)}
            />
            <Select
              allowClear
              placeholder="Lọc trạng thái"
              style={{ width: 180 }}
              value={statusFilter}
              onChange={(value) => setStatusFilter(value as TaskStatus | undefined)}
            >
              <Select.Option value="todo">Cần làm</Select.Option>
              <Select.Option value="doing">Đang làm</Select.Option>
              <Select.Option value="done">Hoàn thành</Select.Option>
            </Select>
          </Space>
          <Table rowKey="id" columns={tableColumns} dataSource={filteredTasks} pagination={{ pageSize: 6 }} />
        </TabPane>
      </Tabs>

      <Modal
        title={editingTask ? 'Chỉnh sửa task' : 'Thêm task'}
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={saveTask}
        okText="Lưu"
        cancelText="Hủy"
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên task" rules={[{ required: true, message: 'Vui lòng nhập tên task' }]}>
            <Input placeholder="Nhập tên công việc" />
          </Form.Item>
          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả ngắn về công việc" />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="priority" label="Mức độ ưu tiên" rules={[{ required: true, message: 'Vui lòng chọn ưu tiên' }]}>
            <Select>
              <Select.Option value="high">Cao</Select.Option>
              <Select.Option value="medium">Trung bình</Select.Option>
              <Select.Option value="low">Thấp</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="tag" label="Tag">
            <Input placeholder="Ví dụ: Học tập, Cá nhân, Dự án" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
