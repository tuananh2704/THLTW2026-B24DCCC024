import { Card, Form, Input, DatePicker, Select, Button, message } from 'antd';
import { useEffect, useState } from 'react';

const VanBang = () => {

  const [form] = Form.useForm();

  const [soVanBang, setSoVanBang] = useState<any[]>([]);
  const [selectedNam, setSelectedNam] = useState<number | null>(null);
  const [soVaoSo, setSoVaoSo] = useState<number>(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('soVanBang') || '[]');
    setSoVanBang(Array.isArray(data) ? data : []);
  }, []);

  
  const handleChonNam = (nam: number) => {

    setSelectedNam(nam);

    const so = soVanBang.find(s => s.nam === nam);

    if (so) {
      setSoVaoSo(so.soHienTai + 1);
    }
  };

  
  const handleSubmit = (values: any) => {

    if (!selectedNam) {
      return message.error('Chọn năm');
    }

   
    const soList = JSON.parse(localStorage.getItem('soVanBang') || '[]');

    const index = soList.findIndex((s: any) => s.nam === selectedNam);

    if (index === -1) {
      return message.error('Không tìm thấy sổ');
    }

    const soHienTai = soList[index].soHienTai + 1;

    
    soList[index].soHienTai = soHienTai;

    localStorage.setItem('soVanBang', JSON.stringify(soList));

  
    const ds = JSON.parse(localStorage.getItem('vanBang') || '[]');

    const newItem = {
      id: Date.now(),
      soVaoSo: soHienTai,
      soHieu: values.soHieu,
      msv: values.msv,
      hoTen: values.hoTen,
      ngaySinh: values.ngaySinh.format('YYYY-MM-DD'),
      nam: selectedNam
    };

    const newList = [...ds, newItem];

    localStorage.setItem('vanBang', JSON.stringify(newList));

    message.success('Thêm văn bằng thành công');

   
    form.resetFields();
    setSoVaoSo(0);
    setSelectedNam(null);
  };

  return (
    <Card title="Thông tin văn bằng">

      <Form layout="vertical" form={form} onFinish={handleSubmit}>

        <Form.Item label="Chọn năm">
          <Select
            placeholder="Chọn năm"
            onChange={handleChonNam}
          >
            {soVanBang.map(s => (
              <Select.Option key={s.id} value={s.nam}>
                Năm {s.nam}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="Số vào sổ">
          <Input value={soVaoSo} disabled />
        </Form.Item>

        <Form.Item name="soHieu" label="Số hiệu văn bằng" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="msv" label="Mã sinh viên" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="hoTen" label="Họ tên" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="ngaySinh" label="Ngày sinh" rules={[{ required: true }]}>
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Thêm văn bằng
        </Button>

      </Form>

    </Card>
  );
};

export default VanBang;