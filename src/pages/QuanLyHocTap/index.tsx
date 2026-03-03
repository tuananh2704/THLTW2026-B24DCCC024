import React, { useEffect, useState } from 'react';
import {
  Card,
  Button,
  Input,
  List,
  Form,
  Select,
  DatePicker,
  InputNumber,
  Progress,
  Tag,
  Row,
  Col,
  message,
} from 'antd';
import moment from 'moment';

const { Option } = Select;

interface LichHoc {
  mon: string;
  ngay: string;
  thoiLuong: number;
  noiDung?: string;
  ghiChu?: string;
}

const QuanLyHocTap: React.FC = () => {
  const [monHoc, setMonHoc] = useState<string[]>([]);
  const [lichHoc, setLichHoc] = useState<LichHoc[]>([]);
  const [mucTieu, setMucTieu] = useState<number>(20);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const [form] = Form.useForm();

  
  useEffect(() => {
    const storedMon = localStorage.getItem('monHoc');
    const storedLich = localStorage.getItem('lichHoc');
    const storedMucTieu = localStorage.getItem('mucTieu');

    setMonHoc(storedMon ? JSON.parse(storedMon) : ['Toán', 'Văn', 'Anh']);
    setLichHoc(storedLich ? JSON.parse(storedLich) : []);
    setMucTieu(storedMucTieu ? Number(storedMucTieu) : 20);
  }, []);

  
  useEffect(() => {
    localStorage.setItem('monHoc', JSON.stringify(monHoc));
    localStorage.setItem('lichHoc', JSON.stringify(lichHoc));
    localStorage.setItem('mucTieu', mucTieu.toString());
  }, [monHoc, lichHoc, mucTieu]);

 
  const themMon = (ten: string) => {
    if (!ten) return;
    if (monHoc.includes(ten)) {
      message.warning('Môn đã tồn tại');
      return;
    }
    setMonHoc([...monHoc, ten]);
  };

  const xoaMon = (ten: string) => {
    setMonHoc(monHoc.filter((m) => m !== ten));
  };

  
  const handleSubmit = (values: any) => {
    const newItem: LichHoc = {
      ...values,
      ngay: values.ngay.format('DD/MM/YYYY HH:mm'),
    };

    if (editIndex !== null) {
      const updated = [...lichHoc];
      updated[editIndex] = newItem;
      setLichHoc(updated);
      setEditIndex(null);
    } else {
      setLichHoc([...lichHoc, newItem]);
    }

    form.resetFields();
  };

  const suaLich = (index: number) => {
    const item = lichHoc[index];
    form.setFieldsValue({
      ...item,
      ngay: moment(item.ngay, 'DD/MM/YYYY HH:mm'),
    });
    setEditIndex(index);
  };

  const xoaLich = (index: number) => {
    const updated = lichHoc.filter((_, i) => i !== index);
    setLichHoc(updated);
  };

  const tongGio = lichHoc.reduce((sum, item) => sum + item.thoiLuong, 0);

  return (
    <Card title="📚 Ứng dụng quản lý học tập">
      <Row gutter={16}>
        {}
        <Col span={12}>
          <Card title="📖 Danh mục môn học">
            <Input.Search
              placeholder="Nhập tên môn"
              enterButton="Thêm"
              onSearch={themMon}
            />

            <List
              style={{ marginTop: 15 }}
              dataSource={monHoc}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button danger onClick={() => xoaMon(item)}>
                      Xóa
                    </Button>,
                  ]}
                >
                  {item}
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {}
        <Col span={12}>
          <Card title="🎯 Mục tiêu tháng">
            <InputNumber
              value={mucTieu}
              min={1}
              onChange={(value) => setMucTieu(value || 0)}
            />{' '}
            giờ

            <Progress
              percent={mucTieu === 0 ? 0 : Math.min((tongGio / mucTieu) * 100, 100)}
              status={tongGio >= mucTieu ? 'success' : 'active'}
              style={{ marginTop: 15 }}
            />

            {tongGio >= mucTieu ? (
              <Tag color="green">Đã đạt mục tiêu</Tag>
            ) : (
              <Tag color="red">Chưa đạt mục tiêu</Tag>
            )}
          </Card>
        </Col>
      </Row>

      {}
      <Card title="📈 Quản lý tiến độ học tập" style={{ marginTop: 20 }}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="mon" label="Môn học" rules={[{ required: true }]}>
                <Select>
                  {monHoc.map((m) => (
                    <Option key={m}>{m}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item name="ngay" label="Ngày giờ" rules={[{ required: true }]}>
                <DatePicker showTime style={{ width: '100%' }} />
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item
                name="thoiLuong"
                label="Thời lượng (giờ)"
                rules={[{ required: true }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item name="noiDung" label="Nội dung">
                <Input />
              </Form.Item>
            </Col>

            <Col span={4}>
              <Form.Item name="ghiChu" label="Ghi chú">
  <Input.TextArea rows={4} placeholder="Nhập ghi chú..." />
</Form.Item>
            </Col>
          </Row>

          <Button type="primary" htmlType="submit">
            {editIndex !== null ? 'Cập nhật' : 'Thêm buổi học'}
          </Button>
        </Form>

        {}
        <List
          style={{ marginTop: 20 }}
          dataSource={lichHoc}
          locale={{ emptyText: 'Chưa có dữ liệu học tập' }}
          renderItem={(item, index) => (
            <List.Item
              actions={[
                <Button type="link" onClick={() => suaLich(index)}>
                  Sửa
                </Button>,
                <Button danger type="link" onClick={() => xoaLich(index)}>
                  Xóa
                </Button>,
              ]}
            >
              <Card style={{ width: '100%' }}>
                <Tag color="blue">{item.mon}</Tag>
                <p><strong>🕒 Thời gian:</strong> {item.ngay}</p>
                <p><strong>⏱ Thời lượng:</strong> {item.thoiLuong} giờ</p>
                <p><strong>📖 Nội dung:</strong> {item.noiDung || '---'}</p>
                <p><strong>📝 Ghi chú:</strong> {item.ghiChu || '---'}</p>
              </Card>
            </List.Item>
          )}
        />
      </Card>
    </Card>
  );
};

export default QuanLyHocTap;