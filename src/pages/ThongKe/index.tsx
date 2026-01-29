import { useModel } from 'umi';
import { Card, Col, Row, Statistic, Progress, Badge } from 'antd';
import {
  ShoppingOutlined,
  AppstoreOutlined,
  DollarOutlined,
  FileDoneOutlined,
} from '@ant-design/icons';
import { useMemo } from 'react';

const ThongKe = () => {
  const { products, orders } = useModel('useStore');

  /* ===== TÍNH TOÁN ===== */
  const totalProducts = products.length;

  const totalStockValue = useMemo(() => {
    return products.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );
  }, [products]);

  const totalOrders = orders.length;

  const revenue = useMemo(() => {
    return orders
      .filter(o => o.status === 'Hoàn thành')
      .reduce((sum, o) => sum + o.totalAmount, 0);
  }, [orders]);

  const orderStatusCount = useMemo(() => {
    return {
      pending: orders.filter(o => o.status === 'Chờ xử lý').length,
      shipping: orders.filter(o => o.status === 'Đang giao').length,
      done: orders.filter(o => o.status === 'Hoàn thành').length,
      cancel: orders.filter(o => o.status === 'Đã hủy').length,
    };
  }, [orders]);

  const totalForProgress =
    orderStatusCount.pending +
    orderStatusCount.shipping +
    orderStatusCount.done +
    orderStatusCount.cancel || 1;

  return (
    <Row gutter={[16, 16]}>
      {/* ===== TỔNG SẢN PHẨM ===== */}
      <Col span={6}>
        <Card>
          <Statistic
            title="Tổng sản phẩm"
            value={totalProducts}
            prefix={<AppstoreOutlined />}
          />
        </Card>
      </Col>

      {/* ===== GIÁ TRỊ TỒN KHO ===== */}
      <Col span={6}>
        <Card>
          <Statistic
            title="Giá trị tồn kho"
            value={totalStockValue}
            suffix="đ"
            prefix={<ShoppingOutlined />}
          />
        </Card>
      </Col>

      {/* ===== TỔNG ĐƠN HÀNG ===== */}
      <Col span={6}>
        <Card>
          <Statistic
            title="Tổng đơn hàng"
            value={totalOrders}
            prefix={<FileDoneOutlined />}
          />
        </Card>
      </Col>

      {/* ===== DOANH THU ===== */}
      <Col span={6}>
        <Card>
          <Statistic
            title="Doanh thu"
            value={revenue}
            suffix="đ"
            prefix={<DollarOutlined />}
          />
        </Card>
      </Col>

      {/* ===== TRẠNG THÁI ĐƠN HÀNG ===== */}
      <Col span={24}>
        <Card title="Trạng thái đơn hàng">
          <Row gutter={16}>
            <Col span={6}>
              <Badge status="processing" text="Chờ xử lý" />
              <Progress
                percent={Math.round(
                  (orderStatusCount.pending / totalForProgress) * 100,
                )}
              />
            </Col>

            <Col span={6}>
              <Badge status="warning" text="Đang giao" />
              <Progress
                percent={Math.round(
                  (orderStatusCount.shipping / totalForProgress) * 100,
                )}
                status="active"
              />
            </Col>

            <Col span={6}>
              <Badge status="success" text="Hoàn thành" />
              <Progress
                percent={Math.round(
                  (orderStatusCount.done / totalForProgress) * 100,
                )}
                status="success"
              />
            </Col>

            <Col span={6}>
              <Badge status="error" text="Đã hủy" />
              <Progress
                percent={Math.round(
                  (orderStatusCount.cancel / totalForProgress) * 100,
                )}
                status="exception"
              />
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
};

export default ThongKe;
