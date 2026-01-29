import { useModel } from 'umi';
import {
  Table,
  Tag,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
} from 'antd';
import { useMemo, useState } from 'react';
import type { ColumnsType } from 'antd/es/table';
import type { Product } from '@/models/useStore';

/* ===== TRẠNG THÁI ===== */
const getStatus = (qty: number) => {
  if (qty === 0) return 'Hết hàng';
  if (qty <= 10) return 'Sắp hết';
  return 'Còn hàng';
};

const statusTag = (qty: number) => {
  const s = getStatus(qty);
  if (s === 'Hết hàng') return <Tag color="red">Hết hàng</Tag>;
  if (s === 'Sắp hết') return <Tag color="orange">Sắp hết</Tag>;
  return <Tag color="green">Còn hàng</Tag>;
};

const SanPham2 = () => {
  const { products, updateProduct } = useModel('useStore');

  /* ===== EDIT ===== */
  const [editing, setEditing] = useState<Product | null>(null);
  const [form] = Form.useForm<Product>();

  /* ===== FILTER STATE ===== */
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<string | undefined>();
  const [status, setStatus] = useState<string | undefined>();
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();
  const [applyFilter, setApplyFilter] = useState(0); // ấn TÌM mới lọc

  /* ===== FILTER LOGIC ===== */
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // tên
      if (
        keyword &&
        !p.name.toLowerCase().includes(keyword.toLowerCase())
      )
        return false;

      // danh mục
      if (category && p.category !== category) return false;

      // trạng thái
      if (status && getStatus(p.quantity) !== status) return false;

      // giá từ - đến
      if (minPrice !== undefined && p.price < minPrice) return false;
      if (maxPrice !== undefined && p.price > maxPrice) return false;

      return true;
    });
  }, [
    products,
    keyword,
    category,
    status,
    minPrice,
    maxPrice,
    applyFilter,
  ]);

  /* ===== TABLE ===== */
  const columns: ColumnsType<Product> = [
    { title: 'STT', render: (_, __, i) => i + 1 },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    { title: 'Danh mục', dataIndex: 'category' },
    {
      title: 'Giá',
      dataIndex: 'price',
      sorter: (a, b) => a.price - b.price,
      render: v => `${v.toLocaleString()} đ`,
    },
    {
      title: 'Tồn kho',
      dataIndex: 'quantity',
      sorter: (a, b) => a.quantity - b.quantity,
    },
    {
      title: 'Trạng thái',
      render: (_, r) => statusTag(r.quantity),
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button
          size="small"
          onClick={() => {
            setEditing(r);
            form.setFieldsValue(r);
          }}
        >
          Sửa
        </Button>
      ),
    },
  ];

  return (
    <>
      {/* ===== FILTER BAR ===== */}
      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder="Tìm tên sản phẩm"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 200 }}
        />

        <Select
          placeholder="Danh mục"
          allowClear
          value={category}
          onChange={v => setCategory(v)}
          style={{ width: 160 }}
          options={[
            { value: 'Laptop' },
            { value: 'Điện thoại' },
            { value: 'Máy tính bảng' },
            { value: 'Phụ kiện' },
          ]}
        />

        <Select
          placeholder="Trạng thái"
          allowClear
          value={status}
          onChange={v => setStatus(v)}
          style={{ width: 160 }}
          options={[
            { value: 'Còn hàng' },
            { value: 'Sắp hết' },
            { value: 'Hết hàng' },
          ]}
        />

        <InputNumber
          placeholder="Giá từ"
          value={minPrice}
          min={0}
          onChange={v => setMinPrice(v ?? undefined)}
          style={{ width: 120 }}
        />

        <InputNumber
          placeholder="Giá đến"
          value={maxPrice}
          min={0}
          onChange={v => setMaxPrice(v ?? undefined)}
          style={{ width: 120 }}
        />

        <Button type="primary" onClick={() => setApplyFilter(v => v + 1)}>
          Tìm
        </Button>
      </Space>

      {/* ===== TABLE ===== */}
      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredProducts}
        pagination={{ pageSize: 5 }}
      />

      {/* ===== EDIT MODAL ===== */}
      <Modal
        visible={!!editing}
        title="Sửa sản phẩm"
        onCancel={() => setEditing(null)}
        onOk={() => form.submit()}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={v => {
            updateProduct({ ...editing!, ...v });
            setEditing(null);
          }}
        >
          <Form.Item
            name="name"
            label="Tên sản phẩm"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="category"
            label="Danh mục"
            rules={[{ required: true }]}
          >
            <Select
              options={[
                { value: 'Laptop' },
                { value: 'Điện thoại' },
                { value: 'Máy tính bảng' },
                { value: 'Phụ kiện' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="price"
            label="Giá"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="quantity"
            label="Số lượng"
            rules={[{ required: true }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default SanPham2;
