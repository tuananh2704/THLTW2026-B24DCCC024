import { Card, Table, Button, Modal, Form, Input, InputNumber, Space } from 'antd';
import { useState, useEffect } from 'react';

interface MonHocType {
  id: number;
  ten: string;
  ma: string;
  tinchi: number;
}

const dataMacDinh: MonHocType[] = [
  { id: 1, ten: 'Lập trình Web', ma: 'INT2204', tinchi: 3 },
  { id: 2, ten: 'Cấu trúc dữ liệu', ma: 'INT2210', tinchi: 3 },
  { id: 3, ten: 'Trí tuệ nhân tạo', ma: 'INT3402', tinchi: 3 },
];

const MonHoc = () => {

  const [data, setData] = useState<MonHocType[]>([]);
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<MonHocType | null>(null);

  const [form] = Form.useForm();

  // load dữ liệu
  useEffect(() => {

    const stored = localStorage.getItem('danhSachMonHoc');

    if (stored) {
      setData(JSON.parse(stored));
    } else {
      setData(dataMacDinh);
      localStorage.setItem('danhSachMonHoc', JSON.stringify(dataMacDinh));
    }

  }, []);

  // lưu local
  useEffect(() => {
    if (data.length > 0) {
      localStorage.setItem('danhSachMonHoc', JSON.stringify(data));
    }
  }, [data]);

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setVisible(true);
  };

  const handleEdit = (record: MonHocType) => {
    setEditing(record);
    form.setFieldsValue(record);
    setVisible(true);
  };

  const handleDelete = (id: number) => {
    setData(data.filter(item => item.id !== id));
  };

  const handleSubmit = (values: any) => {

    if (editing) {

      const updated = data.map(item =>
        item.id === editing.id ? { ...item, ...values } : item
      );

      setData(updated);

    } else {

      const newItem = {
        id: Date.now(),
        ...values
      };

      setData([...data, newItem]);

    }

    setVisible(false);

  };

  const columns = [
    {
      title: 'Mã môn',
      dataIndex: 'ma'
    },
    {
      title: 'Tên môn',
      dataIndex: 'ten'
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'tinchi'
    },
    {
      title: 'Hành động',
      render: (_: any, record: MonHocType) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Sửa</Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      )
    }
  ];

  return (
    <Card title="Quản lý danh sách môn học">

      <Button type="primary" onClick={handleAdd}>
        Thêm môn học
      </Button>

      <Table
        style={{ marginTop: 20 }}
        columns={columns}
        dataSource={data}
        rowKey="id"
      />

      <Modal
        title={editing ? 'Sửa môn học' : 'Thêm môn học'}
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        centered
      >

        <Form form={form} layout="vertical" onFinish={handleSubmit}>

          <Form.Item
            name="ma"
            label="Mã môn"
            rules={[{ required: true, message: 'Nhập mã môn' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="ten"
            label="Tên môn"
            rules={[{ required: true, message: 'Nhập tên môn' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="tinchi"
            label="Số tín chỉ"
            rules={[{ required: true, message: 'Nhập số tín chỉ' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

        </Form>

      </Modal>

    </Card>
  );
};

export default MonHoc;