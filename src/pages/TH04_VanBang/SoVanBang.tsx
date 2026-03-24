import { Card, Form, InputNumber, Button, Table, Space, message } from 'antd';
import { useEffect, useState } from 'react';

interface SoVanBangType {
  id: number;
  nam: number;
  soHienTai: number;
}

const SoVanBang = () => {

  const [form] = Form.useForm();
  const [data, setData] = useState<SoVanBangType[]>([]);

 
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('soVanBang') || '[]');
    setData(Array.isArray(stored) ? stored : []);
  }, []);

  
  const handleSubmit = (values: any) => {

    const { nam } = values;

   
    const existed = data.find(item => item.nam === nam);

    if (existed) {
      return message.error('Năm này đã tồn tại');
    }

    const newItem: SoVanBangType = {
      id: Date.now(),
      nam,
      soHienTai: 0 
    };

    const newList = [...data, newItem];

    setData(newList);
    localStorage.setItem('soVanBang', JSON.stringify(newList));

    message.success('Tạo sổ thành công');
    form.resetFields();
  };

  
  const handleDelete = (id: number) => {
    const newList = data.filter(item => item.id !== id);
    setData(newList);
    localStorage.setItem('soVanBang', JSON.stringify(newList));
  };

 
  const columns = [
    {
      title: 'Năm',
      dataIndex: 'nam'
    },
    {
      title: 'Số hiện tại',
      dataIndex: 'soHienTai'
    },
    {
      title: 'Hành động',
      render: (_: any, record: SoVanBangType) => (
        <Button danger onClick={() => handleDelete(record.id)}>
          Xóa
        </Button>
      )
    }
  ];

  return (
    <Card title="Quản lý sổ văn bằng">

      {/* FORM */}
      <Form
        form={form}
        layout="inline"
        onFinish={handleSubmit}
      >

        <Form.Item
          name="nam"
          rules={[{ required: true, message: 'Nhập năm' }]}
        >
          <InputNumber placeholder="Nhập năm" />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Tạo sổ
        </Button>

      </Form>

      {/* TABLE */}
      <Table
        style={{ marginTop: 20 }}
        dataSource={data}
        columns={columns}
        rowKey="id"
      />

    </Card>
  );
};

export default SoVanBang;