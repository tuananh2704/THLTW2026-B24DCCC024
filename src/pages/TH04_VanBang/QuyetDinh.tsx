import { Card, Form, Input, DatePicker, Select, Button, Table, Space, message } from 'antd';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

interface QuyetDinhType {
  id: number;
  soQD: string;
  ngayBanHanh: string;
  trichYeu: string;
  nam: number;
}

const QuyetDinh = () => {

  const [form] = Form.useForm();

  const [dsQD, setDsQD] = useState<QuyetDinhType[]>([]);
  const [soVanBang, setSoVanBang] = useState<any[]>([]);

  // load localStorage
  useEffect(() => {

    const qd = JSON.parse(localStorage.getItem('quyetDinh') || '[]');
    const svb = JSON.parse(localStorage.getItem('soVanBang') || '[]');

    setDsQD(Array.isArray(qd) ? qd : []);
    setSoVanBang(Array.isArray(svb) ? svb : []);

  }, []);

 
  const handleSubmit = (values: any) => {

    const newItem: QuyetDinhType = {
      id: Date.now(),
      soQD: values.soQD,
      ngayBanHanh: values.ngay.format('YYYY-MM-DD'),
      trichYeu: values.trichYeu,
      nam: values.nam,
    };

    const newList = [...dsQD, newItem];

    setDsQD(newList);
    localStorage.setItem('quyetDinh', JSON.stringify(newList));

    message.success('Thêm quyết định thành công');
    form.resetFields();
  };

 
  const handleDelete = (id: number) => {
    const newList = dsQD.filter(item => item.id !== id);
    setDsQD(newList);
    localStorage.setItem('quyetDinh', JSON.stringify(newList));
  };

  
  const columns = [
    {
      title: 'Số QĐ',
      dataIndex: 'soQD'
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh'
    },
    {
      title: 'Trích yếu',
      dataIndex: 'trichYeu'
    },
    {
      title: 'Năm (sổ)',
      dataIndex: 'nam'
    },
    {
      title: 'Hành động',
      render: (_: any, record: QuyetDinhType) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Xóa
        </Button>
      )
    }
  ];

  return (
    <Card title="Quyết định tốt nghiệp">

      {/* FORM */}
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >

        <Form.Item
          name="soQD"
          label="Số quyết định"
          rules={[{ required: true, message: 'Nhập số quyết định' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="ngay"
          label="Ngày ban hành"
          rules={[{ required: true, message: 'Chọn ngày' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="trichYeu"
          label="Trích yếu"
          rules={[{ required: true, message: 'Nhập trích yếu' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="nam"
          label="Thuộc sổ năm"
          rules={[{ required: true, message: 'Chọn năm' }]}
        >
          <Select placeholder="Chọn năm">
            {(soVanBang || []).map((s: any) => (
              <Select.Option key={s.id} value={s.nam}>
                Năm {s.nam}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Thêm quyết định
        </Button>

      </Form>

      {/* TABLE */}
      <Table
        style={{ marginTop: 20 }}
        columns={columns}
        dataSource={dsQD}
        rowKey="id"
      />

    </Card>
  );
};

export default QuyetDinh;