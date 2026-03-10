import { Card, Table, Button, Modal, Form, Input, Select } from "antd";
import { useState, useEffect } from "react";

const { Option } = Select;

const CauHoi = () => {
  const [data, setData] = useState<any[]>([]);
  const [monHoc, setMonHoc] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setData(JSON.parse(localStorage.getItem("danhSachCauHoi") || "[]"));
    setMonHoc(JSON.parse(localStorage.getItem("danhSachMonHoc") || "[]"));
  }, []);

  const handleSubmit = (values: any) => {
    const newItem = { id: Date.now(), ...values };

    const newData = [...data, newItem];

    setData(newData);

    localStorage.setItem("danhSachCauHoi", JSON.stringify(newData));

    setVisible(false);
  };

  const columns = [
    { title: "Mã câu hỏi", dataIndex: "macauhoi" },
    { title: "Mã môn", dataIndex: "mamon" },
    { title: "Nội dung", dataIndex: "noidung" },
  ];

  return (
    <Card title="Quản lý câu hỏi">
      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm câu hỏi
      </Button>

      <Table style={{ marginTop: 20 }} columns={columns} dataSource={data} rowKey="id" />

      <Modal
        title="Thêm câu hỏi"
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="macauhoi" label="Mã câu hỏi" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="mamon" label="Môn học" rules={[{ required: true }]}>
            <Select>
              {monHoc.map((m) => (
                <Option key={m.id} value={m.ma}>
                  {m.ma} - {m.ten}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="noidung" label="Nội dung" rules={[{ required: true }]}>
            <Input.TextArea />
          </Form.Item>

          <Form.Item name="mucDo" label="Mức độ" rules={[{ required: true }]}>
            <Select>
              <Option value="Dễ">Dễ</Option>
              <Option value="Trung bình">Trung bình</Option>
              <Option value="Khó">Khó</Option>
              <Option value="Rất khó">Rất khó</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default CauHoi;