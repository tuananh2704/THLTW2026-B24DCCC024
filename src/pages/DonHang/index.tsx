import { useModel } from 'umi';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Space,
  Tag,
  message,
  
} from 'antd';
import { useMemo, useState } from 'react';
import type { ColumnsType } from 'antd/es/table';
import DatePicker from 'antd/es/date-picker';

import type { Order } from '@/models/useStore';
import dayjs from 'dayjs';

const DonHang = () => {
  const { products, setProducts, orders, addOrder, updateOrderStatus } =
    useModel('useStore');

  /* ===== STATE ===== */
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<Order | null>(null);
  const [form] = Form.useForm();

  // tìm kiếm + lọc
  const [keyword, setKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | undefined>();
  const [dateRange, setDateRange] = useState<any>(null);

  /* ===== TÍNH TỔNG TIỀN ===== */
  const selectedProducts = Form.useWatch('products', form) || [];

  const totalAmount = useMemo(() => {
    return selectedProducts.reduce((sum: number, p: any) => {
      if (!p?.productId || !p?.quantity) return sum;
      const prod = products.find(i => i.id === p.productId);
      return sum + (prod ? prod.price * p.quantity : 0);
    }, 0);
  }, [selectedProducts, products]);

  /* ===== LỌC ĐƠN HÀNG ===== */
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchKeyword =
        o.id.toLowerCase().includes(keyword.toLowerCase()) ||
        o.customerName.toLowerCase().includes(keyword.toLowerCase());

      const matchStatus = statusFilter ? o.status === statusFilter : true;

      const matchDate = dateRange
        ? dayjs(o.createdAt).isBetween(
            dateRange[0],
            dateRange[1],
            'day',
            '[]',
          )
        : true;

      return matchKeyword && matchStatus && matchDate;
    });
  }, [orders, keyword, statusFilter, dateRange]);

  /* ===== TẠO ĐƠN ===== */
  const handleCreateOrder = (values: any) => {
    const order: Order = {
      id: 'DH' + Date.now(),
      customerName: values.customerName,
      phone: values.phone,
      address: values.address,
      products: values.products.map((p: any) => {
        const prod = products.find(i => i.id === p.productId)!;
        return {
          productId: prod.id,
          productName: prod.name,
          quantity: p.quantity,
          price: prod.price,
        };
      }),
      totalAmount,
      status: 'Chờ xử lý',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    addOrder(order);
    message.success('Tạo đơn hàng thành công');
    setOpen(false);
    form.resetFields();
  };

  /* ===== CẬP NHẬT TRẠNG THÁI ===== */
  const handleStatusChange = (order: Order, newStatus: Order['status']) => {
    if (order.status === newStatus) return;

    updateOrderStatus(order.id, newStatus);

    // trừ kho
    if (newStatus === 'Hoàn thành' && order.status !== 'Hoàn thành') {
      setProducts(list =>
        list.map(p => {
          const op = order.products.find(i => i.productId === p.id);
          return op ? { ...p, quantity: p.quantity - op.quantity } : p;
        }),
      );
    }

    // hoàn kho
    if (newStatus === 'Đã hủy' && order.status === 'Hoàn thành') {
      setProducts(list =>
        list.map(p => {
          const op = order.products.find(i => i.productId === p.id);
          return op ? { ...p, quantity: p.quantity + op.quantity } : p;
        }),
      );
    }
  };

  /* ===== TABLE ===== */
  const columns: ColumnsType<Order> = [
    { title: 'Mã đơn', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    { title: 'Số SP', render: (_, r) => r.products.length },
    {
      title: 'Tổng tiền',
      render: (_, r) => `${r.totalAmount.toLocaleString()} đ`,
    },
    {
      title: 'Trạng thái',
      render: (_, r) => (
        <Select
          value={r.status}
          size="small"
          style={{ width: 140 }}
          onChange={v => handleStatusChange(r, v)}
          options={[
            { value: 'Chờ xử lý' },
            { value: 'Đang giao' },
            { value: 'Hoàn thành' },
            { value: 'Đã hủy' },
          ]}
        />
      ),
    },
    { title: 'Ngày tạo', dataIndex: 'createdAt' },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button size="small" onClick={() => setDetail(r)}>
          Xem
        </Button>
      ),
    },
  ];

  return (
    <>
      {/* ===== SEARCH & FILTER ===== */}
      <Space style={{ marginBottom: 16 }} wrap>
        <Input
          placeholder="Tìm mã đơn / tên khách"
          style={{ width: 220 }}
          allowClear
          onChange={e => setKeyword(e.target.value)}
        />

        <Select
          placeholder="Trạng thái"
          allowClear
          style={{ width: 160 }}
          onChange={v => setStatusFilter(v)}
          options={[
            { value: 'Chờ xử lý' },
            { value: 'Đang giao' },
            { value: 'Hoàn thành' },
            { value: 'Đã hủy' },
          ]}
        />

        <DatePicker.RangePicker onChange={v => setDateRange(v)} />

        <Button type="primary" onClick={() => setOpen(true)}>
          Tạo đơn hàng
        </Button>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredOrders}
      />

      {/* ===== MODAL TẠO ĐƠN ===== */}
      <Modal
        visible={open}
        title="Tạo đơn hàng"
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleCreateOrder}>
          <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Số điện thoại"
            rules={[
              { required: true },
              { pattern: /^\d{10,11}$/, message: 'SĐT không hợp lệ' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.List name="products">
            {(fields, { add, remove }) => (
              <>
                {fields.map(field => (
                  <Space key={field.key}>
                    <Form.Item name={[field.name, 'productId']} rules={[{ required: true }]}>
                      <Select placeholder="Sản phẩm" style={{ width: 220 }}>
                        {products.filter(p => p.quantity > 0).map(p => (
                          <Select.Option key={p.id} value={p.id}>
                            {p.name} (còn {p.quantity})
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>

                    <Form.Item name={[field.name, 'quantity']} rules={[{ required: true }]}>
                      <InputNumber min={1} />
                    </Form.Item>

                    <Button danger onClick={() => remove(field.name)}>
                      X
                    </Button>
                  </Space>
                ))}
                <Button block type="dashed" onClick={() => add()}>
                  + Thêm sản phẩm
                </Button>
              </>
            )}
          </Form.List>

          <Tag color="blue" style={{ marginTop: 12 }}>
            Tổng tiền: {totalAmount.toLocaleString()} đ
          </Tag>
        </Form>
      </Modal>

      {/* ===== CHI TIẾT ===== */}
      <Modal
        visible={detail !== null}
        footer={null}
        onCancel={() => setDetail(null)}
        title="Chi tiết đơn hàng"
        width={600}
      >
        {detail && (
          <>
            <p><b>Mã đơn:</b> {detail.id}</p>
            <p><b>Khách:</b> {detail.customerName}</p>
            <p><b>SĐT:</b> {detail.phone}</p>
            <p><b>Địa chỉ:</b> {detail.address}</p>

            <Table
              rowKey="productId"
              pagination={false}
              dataSource={detail.products}
              size="small"
              columns={[
                { title: 'Sản phẩm', dataIndex: 'productName' },
                { title: 'Giá', dataIndex: 'price', render: v => v.toLocaleString() + ' đ' },
                { title: 'SL', dataIndex: 'quantity' },
                {
                  title: 'Thành tiền',
                  render: (_, r) => (r.price * r.quantity).toLocaleString() + ' đ',
                },
              ]}
            />

            <h3 style={{ textAlign: 'right', marginTop: 12 }}>
              Tổng tiền:{' '}
              <span style={{ color: '#cf1322' }}>
                {detail.totalAmount.toLocaleString()} đ
              </span>
            </h3>
          </>
        )}
      </Modal>
    </>
  );
};

export default DonHang;
