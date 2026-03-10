import { Card, Table, Button, Modal, Form, Input, Space } from 'antd';
import { useState, useEffect } from 'react';

interface KhoiType {
  id: number;
  ten: string;
}

const KhoiKienThuc = () => {

  const [data, setData] = useState<KhoiType[]>([]);
  const [visible, setVisible] = useState(false);
  const [editing, setEditing] = useState<KhoiType | null>(null);

  const [form] = Form.useForm();

  // load localStorage
  useEffect(() => {

    const stored = localStorage.getItem("khoiKienThuc");

    if (stored) {
      setData(JSON.parse(stored));
    }

  }, []);

  // lưu localStorage
  useEffect(() => {

    localStorage.setItem("khoiKienThuc", JSON.stringify(data));

  }, [data]);

  const handleAdd = () => {
    setEditing(null);
    form.resetFields();
    setVisible(true);
  };

  const handleEdit = (record: KhoiType) => {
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
      title: 'Tên khối kiến thức',
      dataIndex: 'ten'
    },
    {
      title: 'Hành động',
      render: (_: any, record: KhoiType) => (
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

    <Card title="Quản lý danh sách khối kiến thức">

      <Button type="primary" onClick={handleAdd}>
        Thêm khối kiến thức
      </Button>

      <Table
        style={{ marginTop: 20 }}
        columns={columns}
        dataSource={data}
        rowKey="id"
      />

      <Modal
        title={editing ? "Sửa khối kiến thức" : "Thêm khối kiến thức"}
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
        centered
      >

        <Form form={form} layout="vertical" onFinish={handleSubmit}>

          <Form.Item
            name="ten"
            label="Tên khối kiến thức"
            rules={[{ required: true, message: "Nhập tên khối" }]}
          >
            <Input />
          </Form.Item>

        </Form>

      </Modal>

    </Card>

  );
};

export default KhoiKienThuc;