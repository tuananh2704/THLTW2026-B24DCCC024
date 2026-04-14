import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Space,
  Popconfirm,
  Tag,
} from 'antd';
import { useState } from 'react';

const { Option } = Select;

const teachers = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C'];

const Course = () => {
  const [data, setData] = useState<any[]>([]);
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const [search, setSearch] = useState('');
  const [filterTeacher, setFilterTeacher] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [sort, setSort] = useState('');

  
  const handleSubmit = (values: any) => {
    const isDuplicate = data.some(
      (item) =>
        item.name === values.name &&
        item.id !== editing?.id
    );

    if (isDuplicate) {
      alert('Tên khóa học đã tồn tại!');
      return;
    }

    if (editing) {
      setData(
        data.map((item) =>
          item.id === editing.id ? { ...item, ...values } : item
        )
      );
      setEditing(null);
    } else {
      
      const lastId = data.length
        ? Number(data[data.length - 1].id.replace('C', ''))
        : 0;

      const newId = `C${(lastId + 1)
        .toString()
        .padStart(3, '0')}`;

      setData([
        ...data,
        { id: newId, ...values },
      ]);
    }

    form.resetFields();
    setOpen(false);
  };

  
  const handleEdit = (record: any) => {
    setEditing(record);
    form.setFieldsValue(record);
    setOpen(true);
  };

 
  const handleDelete = (record: any) => {
    if (record.students > 0) {
      alert('Không thể xóa khóa học đã có học viên');
      return;
    }
    setData(data.filter((item) => item.id !== record.id));
  };

  
  let filtered = data.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filterTeacher) {
    filtered = filtered.filter((x) => x.teacher === filterTeacher);
  }

  if (filterStatus) {
    filtered = filtered.filter((x) => x.status === filterStatus);
  }

  if (sort === 'students') {
    filtered = [...filtered].sort((a, b) => b.students - a.students);
  }

  
  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Tên khóa học', dataIndex: 'name' },
    { title: 'Giảng viên', dataIndex: 'teacher' },
    { title: 'Số học viên', dataIndex: 'students' },
    {
      title: 'Trạng thái',
      render: (_: any, r: any) => {
        if (r.status === 'OPEN') return <Tag color="green">Đang mở</Tag>;
        if (r.status === 'CLOSED') return <Tag color="red">Đã kết thúc</Tag>;
        return <Tag color="orange">Tạm dừng</Tag>;
      },
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Sửa</Button>

          <Popconfirm
            title="Bạn chắc chắn xóa?"
            onConfirm={() => handleDelete(record)}
          >
            <Button danger disabled={record.students > 0}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Card title="Quản lý khóa học">

        <Space style={{ marginBottom: 20 }}>
          <Input
            placeholder="Tìm theo tên"
            onChange={(e) => setSearch(e.target.value)}
          />

          <Select
            placeholder="Giảng viên"
            style={{ width: 160 }}
            onChange={setFilterTeacher}
            allowClear
          >
            {teachers.map((t) => (
              <Option key={t}>{t}</Option>
            ))}
          </Select>

          <Select
            placeholder="Trạng thái"
            style={{ width: 160 }}
            onChange={setFilterStatus}
            allowClear
          >
            <Option value="OPEN">Đang mở</Option>
            <Option value="CLOSED">Đã kết thúc</Option>
            <Option value="PAUSED">Tạm dừng</Option>
          </Select>

          <Select
            placeholder="Sắp xếp"
            style={{ width: 180 }}
            onChange={setSort}
            allowClear
          >
            <Option value="students">Số học viên giảm dần</Option>
          </Select>

          <Button type="primary" onClick={() => setOpen(true)}>
            Thêm khóa học
          </Button>
        </Space>

        <Table columns={columns} dataSource={filtered} rowKey="id" />
      </Card>

      <Modal
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>

          <Form.Item
            name="name"
            label="Tên khóa học"
            rules={[{ required: true }, { max: 100 }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="teacher"
            label="Giảng viên"
            rules={[{ required: true }]}
          >
            <Select>
              {teachers.map((t) => (
                <Option key={t}>{t}</Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="students" label="Số học viên">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái">
            <Select>
              <Option value="OPEN">Đang mở</Option>
              <Option value="CLOSED">Đã kết thúc</Option>
              <Option value="PAUSED">Tạm dừng</Option>
            </Select>
          </Form.Item>

        </Form>
      </Modal>
    </div>
  );
};

export default Course;