import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Space,
  Tag,
} from 'antd';
import { useState, useEffect } from 'react';

const { Option } = Select;

const Application = ({ clubs }: any) => {

  
  const [data, setData] = useState<any[]>(() => {
    const stored = localStorage.getItem('applications');
    return stored ? JSON.parse(stored) : [];
  });

  const [form] = Form.useForm();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([]);

  const [rejectModal, setRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectIds, setRejectIds] = useState<number[]>([]);

  
  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(data));
  }, [data]);

  const handleSubmit = (values: any) => {
    if (editing) {
      setData((prev) =>
        prev.map((item) =>
          item.id === editing.id ? { ...item, ...values } : item
        )
      );
      setEditing(null);
    } else {
      const newItem = {
        id: Date.now(),
        ...values,
        status: 'Pending',
        history: [],
      };

      setData((prev) => [...prev, newItem]); 
    }

    form.resetFields();
    setOpen(false);
  };

  const handleEdit = (record: any) => {
    setEditing(record);
    form.setFieldsValue(record);
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  
  const handleApprove = (ids: number[]) => {
    setData((prev) =>
      prev.map((item) =>
        ids.includes(item.id)
          ? {
              ...item,
              status: 'Approved',
              history: [
                ...item.history,
                `Approved lúc ${new Date().toLocaleString()}`,
              ],
            }
          : item
      )
    );

    setSelectedRowKeys([]);
  };

 
  const handleReject = () => {
    if (!rejectReason) return;

    setData((prev) =>
      prev.map((item) =>
        rejectIds.includes(item.id)
          ? {
              ...item,
              status: 'Rejected',
              note: rejectReason,
              history: [
                ...item.history,
                `Rejected lúc ${new Date().toLocaleString()} - ${rejectReason}`,
              ],
            }
          : item
      )
    );

    setRejectModal(false);
    setRejectReason('');
    setSelectedRowKeys([]);
  };

  
  const columns = [
    { title: 'Họ tên', dataIndex: 'name' },
    { title: 'Email', dataIndex: 'email' },
    { title: 'SĐT', dataIndex: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender' },
    { title: 'Địa chỉ', dataIndex: 'address' },
    { title: 'Sở trường', dataIndex: 'skill' },
    { title: 'CLB', dataIndex: 'club' },
    { title: 'Lý do', dataIndex: 'reason' },
    {
      title: 'Trạng thái',
      render: (_: any, r: any) => {
        if (r.status === 'Approved') return <Tag color="green">Approved</Tag>;
        if (r.status === 'Rejected') return <Tag color="red">Rejected</Tag>;
        return <Tag color="gold">Pending</Tag>;
      },
    },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Sửa</Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
          <Button onClick={() => handleApprove([record.id])}>
            Duyệt
          </Button>
          <Button
            danger
            onClick={() => {
              setRejectIds([record.id]);
              setRejectModal(true);
            }}
          >
            Từ chối
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Card title="Quản lý đơn đăng ký">

        {}
        <Space style={{ marginBottom: 20 }}>
          <Button type="primary" onClick={() => setOpen(true)}>
            Thêm đơn
          </Button>

          <Button
            type="primary"
            disabled={!selectedRowKeys.length}
            onClick={() => handleApprove(selectedRowKeys)}
          >
            Duyệt ({selectedRowKeys.length})
          </Button>

          <Button
            danger
            disabled={!selectedRowKeys.length}
            onClick={() => {
              setRejectIds(selectedRowKeys);
              setRejectModal(true);
            }}
          >
            Từ chối ({selectedRowKeys.length})
          </Button>
        </Space>

        {}
        <Table
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys as number[]),
          }}
          columns={columns}
          dataSource={data}
          rowKey="id"
        />
      </Card>

      {}
      <Modal
        title="Đơn đăng ký"
        visible={open}
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="name" label="Họ tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input />
          </Form.Item>

          <Form.Item name="phone" label="SĐT">
            <Input />
          </Form.Item>

          <Form.Item name="gender" label="Giới tính">
            <Input />
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ">
            <Input />
          </Form.Item>

          <Form.Item name="skill" label="Sở trường">
            <Input />
          </Form.Item>

          <Form.Item name="club" label="CLB">
            <Select>
              {clubs?.map((c: any) => (
                <Option key={c.id} value={c.name}>
                  {c.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="reason" label="Lý do đăng ký">
            <Input.TextArea />
          </Form.Item>
        </Form>
      </Modal>

      {}
      <Modal
        title="Nhập lý do từ chối"
        visible={rejectModal}
        onOk={handleReject}
        onCancel={() => setRejectModal(false)}
      >
        <Input.TextArea
          placeholder="Nhập lý do..."
          onChange={(e) => setRejectReason(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default Application;