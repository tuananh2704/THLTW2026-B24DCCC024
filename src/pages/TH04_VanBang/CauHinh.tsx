import { Card, Button, Table, Modal, Form, Input, Select, Space } from 'antd';
import { useState, useEffect } from 'react';

const { Option } = Select;

const CauHinh = () => {
  const [data, setData] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    const ds = JSON.parse(localStorage.getItem('cauHinhVanBang') || '[]');
    setData(ds);
  }, []);

  const handleAdd = () => {
    form.resetFields();
    setVisible(true);
  };

  const handleSubmit = (values: any) => {
    const newField = {
      id: Date.now(),
      ten: values.ten,
      kieu: values.kieu,
    };

    const newList = [...data, newField];
    setData(newList);

    localStorage.setItem('cauHinhVanBang', JSON.stringify(newList));
    setVisible(false);
  };

  const handleDelete = (id: number) => {
    const newList = data.filter((item) => item.id !== id);
    setData(newList);
    localStorage.setItem('cauHinhVanBang', JSON.stringify(newList));
  };

  const columns = [
    { title: 'Tên field', dataIndex: 'ten' },
    { title: 'Kiểu dữ liệu', dataIndex: 'kieu' },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  return (
    <Card title="Cấu hình biểu mẫu">

      <Button type="primary" onClick={handleAdd}>
        + Thêm field
      </Button>

      <Table
        style={{ marginTop: 20 }}
        columns={columns}
        dataSource={data}
        rowKey="id"
      />

      <Modal
        title="Thêm field"
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>

          <Form.Item name="ten" label="Tên field" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="kieu" label="Kiểu dữ liệu" rules={[{ required: true }]}>
            <Select>
              <Option value="string">String</Option>
              <Option value="number">Number</Option>
              <Option value="date">Date</Option>
            </Select>
          </Form.Item>

        </Form>
      </Modal>

    </Card>
  );
};

export default CauHinh;