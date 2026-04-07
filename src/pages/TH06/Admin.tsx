import {
  Card,
  Form,
  Input,
  Button,
  Upload,
  Table,
  Space,
  InputNumber,
  Select,
} from 'antd';
import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';

const { Option } = Select;

const Admin = ({ destinations, setDestinations }: any) => {
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<any>(null);

  const safeData = destinations || [];

  const handleSubmit = (values: any) => {
    const file = values.image?.[0]?.originFileObj;

    const imageUrl = file
      ? URL.createObjectURL(file)
      : editing?.image || '';

    const totalPrice =
      Number(values.food || 0) +
      Number(values.hotel || 0) +
      Number(values.move || 0);

    if (editing) {
      setDestinations((prev: any) =>
        prev.map((item: any) =>
          item.id === editing.id
            ? {
                ...item,
                ...values,
                price: totalPrice,
                image: imageUrl,
              }
            : item
        )
      );
      setEditing(null);
    } else {
      const newItem = {
        id: Date.now(),
        ...values,
        price: totalPrice,
        image: imageUrl,
      };

      setDestinations((prev: any) => [...prev, newItem]);
    }

    form.resetFields();
  };

  const handleEdit = (record: any) => {
    setEditing(record);

    form.setFieldsValue({
      ...record,
      image: record.image
        ? [
            {
              uid: '-1',
              name: 'image.png',
              status: 'done',
              url: record.image,
            },
          ]
        : [],
    });
  };

  const handleDelete = (id: number) => {
    setDestinations((prev: any) =>
      prev.filter((item: any) => item.id !== id)
    );
  };

  const totalMoney = safeData.reduce(
    (sum: number, p: any) => sum + Number(p.price || 0),
    0
  );

  const totalFood = safeData.reduce(
    (s: number, p: any) => s + Number(p.food || 0),
    0
  );

  const totalStay = safeData.reduce(
    (s: number, p: any) => s + Number(p.hotel || 0),
    0
  );

  const totalMove = safeData.reduce(
    (s: number, p: any) => s + Number(p.move || 0),
    0
  );

  const popular = safeData.length ? safeData[0].name : null;

  const columns = [
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Loại', dataIndex: 'type' }, // 🔥 thêm cột
    { title: 'Mô tả', dataIndex: 'description' },
    { title: 'Thời gian', dataIndex: 'time' },
    { title: 'Ăn uống', dataIndex: 'food' },
    { title: 'Lưu trú', dataIndex: 'hotel' },
    { title: 'Di chuyển', dataIndex: 'move' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Rating', dataIndex: 'rating' },
    {
      title: 'Hành động',
      render: (_: any, record: any) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Sửa</Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card title="Quản lý điểm đến">
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="image"
            label="Ảnh"
            valuePropName="fileList"
            getValueFromEvent={(e) => e.fileList || []}
          >
            <Upload listType="picture-card" beforeUpload={() => false}>
              <PlusOutlined />
            </Upload>
          </Form.Item>

          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          {/* 🔥 THÊM LOẠI Ở ĐÂY */}
          <Form.Item name="type" label="Loại">
            <Select>
              <Option value="biển">Biển</Option>
              <Option value="núi">Núi</Option>
              <Option value="thành phố">Thành phố</Option>
            </Select>
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input />
          </Form.Item>

          <Form.Item name="time" label="Thời gian tham quan">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="food" label="Ăn uống">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="hotel" label="Lưu trú">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="move" label="Di chuyển">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="rating" label="Rating">
            <InputNumber min={1} max={5} style={{ width: '100%' }} />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            {editing ? 'Cập nhật' : 'Thêm'}
          </Button>
        </Form>
      </Card>

      <Card title="Danh sách điểm đến" style={{ marginTop: 20 }}>
        <Table columns={columns} dataSource={safeData} rowKey="id" />
      </Card>

      <Card title="Thống kê" style={{ marginTop: 20 }}>
        <p>💰 Tổng tiền: {totalMoney}</p>
        <p>🔥 Địa điểm phổ biến: {popular || 'Chưa có'}</p>
        <p>🍔 Ăn uống: {totalFood}</p>
        <p>🏨 Lưu trú: {totalStay}</p>
        <p>🚗 Di chuyển: {totalMove}</p>
      </Card>
    </div>
  );
};

export default Admin;