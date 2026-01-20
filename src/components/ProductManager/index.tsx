import React, { useState } from 'react';
import {
  Table,
  Button,
  Form,
  Input,
  InputNumber,
  Space,
  Popconfirm,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';


interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}


const initialData: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

const ProductManager: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialData);
  const [searchText, setSearchText] = useState('');
  const [showForm, setShowForm] = useState(false);

 
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  /* ====== ADD ====== */
  const handleAdd = (values: Omit<Product, 'id'>) => {
    setProducts([...products, { id: Date.now(), ...values }]);
    message.success('Thêm sản phẩm thành công');
    setShowForm(false);
  };

  /* ====== DELETE ====== */
  const handleDelete = (id: number) => {
    setProducts(products.filter((item) => item.id !== id));
    message.success('Xóa sản phẩm thành công');
  };

  /* ====== TABLE COLUMNS ====== */
  const columns: ColumnsType<Product> = [
    { title: 'STT', render: (_, __, i) => i + 1 },
    { title: 'Tên sản phẩm', dataIndex: 'name' },
    {
      title: 'Giá',
      dataIndex: 'price',
      render: (v: number) => `${v.toLocaleString()} đ`,
    },
    { title: 'Số lượng', dataIndex: 'quantity' },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Popconfirm title="Xóa sản phẩm?" onConfirm={() => handleDelete(r.id)}>
          <Button danger size="small">
            Xóa
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <div style={{ position: 'relative' }}>
      {/* ===== TOP BAR ===== */}
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm kiếm sản phẩm"
          allowClear
          onChange={(e) => setSearchText(e.target.value)}
        />
        <Button type="primary" onClick={() => setShowForm(!showForm)}>
          Thêm sản phẩm
        </Button>
      </Space>

      {/* ===== FLOATING FORM ===== */}
      {showForm && (
  <>
    {/* ===== OVERLAY ===== */}
    <div
      onClick={() => setShowForm(false)}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
        zIndex: 999,
      }}
    />

    {/* ===== POPUP FORM ===== */}
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 360,
        background: '#fff',
        padding: 16,
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        borderRadius: 8,
        zIndex: 1000,
      }}
    >
      <Form layout="vertical" onFinish={handleAdd}>
        <Form.Item
          label="Tên sản phẩm"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
        >
          <Input size="small" />
        </Form.Item>

        <Form.Item
          label="Giá"
          name="price"
          rules={[
            { required: true, message: 'Vui lòng nhập giá' },
            { type: 'number', min: 1, message: 'Giá phải là số dương' },
          ]}
        >
          <InputNumber size="small" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          label="Số lượng"
          name="quantity"
          rules={[
            { required: true, message: 'Vui lòng nhập số lượng' },
            { type: 'number', min: 1, message: 'Số lượng phải là số nguyên dương' },
          ]}
        >
          <InputNumber size="small" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
          <Button
            size="small"
            onClick={() => setShowForm(false)}
            style={{ marginRight: 8 }}
          >
            Hủy
          </Button>
          <Button size="small" type="primary" htmlType="submit">
            Thêm
          </Button>
        </Form.Item>
      </Form>
    </div>
  </>
)}


      {/* ===== TABLE ===== */}
      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredProducts}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default ProductManager;
