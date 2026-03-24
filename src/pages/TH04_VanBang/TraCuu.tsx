import { Card, Form, Input, Button, Row, Col, DatePicker, message } from 'antd';
import { useState } from 'react';

const TraCuu = () => {

  const [form] = Form.useForm();
  const [data, setData] = useState<any[]>([]);

  const handleSearch = (values: any) => {

    const filled = Object.values(values).filter(v => v);
    if (filled.length < 2) {
      return message.error('Nhập ít nhất 2 điều kiện');
    }

    const ds = JSON.parse(localStorage.getItem('vanBang') || '[]');

    const result = ds.filter((item: any) =>
      (!values.soHieu || item.soHieu.includes(values.soHieu)) &&
      (!values.soVaoSo || item.soVaoSo == values.soVaoSo) &&
      (!values.msv || item.msv.includes(values.msv)) &&
      (!values.hoTen || item.hoTen.includes(values.hoTen))
    );

    setData(result);
  };

  return (
    <Card title="Tra cứu văn bằng">

      <Form form={form} layout="vertical" onFinish={handleSearch}>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item label="Số hiệu văn bằng" name="soHieu">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item label="Số vào sổ" name="soVaoSo">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item label="Mã sinh viên" name="msv">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item label="Họ tên" name="hoTen">
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={6}>
            <Form.Item label="Ngày sinh" name="ngaySinh">
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" htmlType="submit">
          🔍 Tìm kiếm
        </Button>

      </Form>

      <div style={{ marginTop: 20 }}>
        {data.map((item, index) => (
          <Card key={index} style={{ marginBottom: 10 }}>
            {item.hoTen} - {item.msv} - {item.soHieu}
          </Card>
        ))}
      </div>

    </Card>
  );
};

export default TraCuu;