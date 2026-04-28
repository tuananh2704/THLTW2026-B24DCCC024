import {
  Table,
  Modal,
  Form,
  InputNumber,
  Button,
  Tag,
  Card,
  Space,
  Popconfirm,
  DatePicker,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";

export default function HealthLog() {
  const [data, setData] = useState<any[]>([
    {
      key: 1,
      date: "2026-04-25",
      weight: 70,
      height: 170,
      heart: 70,
      sleep: 7,
    },
    {
      key: 2,
      date: "2026-04-26",
      weight: 72,
      height: 170,
      heart: 72,
      sleep: 6,
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form] = Form.useForm();

  // BMI
  const getBMI = (w: number, h: number) => {
    const bmi = w / ((h / 100) ** 2);
    return bmi;
  };

  const getTag = (bmi: number) => {
    if (bmi < 18.5) return { color: "blue", text: "Thiếu cân" };
    if (bmi < 25) return { color: "green", text: "Bình thường" };
    if (bmi < 30) return { color: "gold", text: "Thừa cân" };
    return { color: "red", text: "Béo phì" };
  };

  // ADD + EDIT
  const submit = () => {
    form.validateFields().then((v) => {
      const item = {
        ...v,
        key: editing ? editing.key : Date.now(),
        date: v.date.format("YYYY-MM-DD"),
      };

      if (editing) {
        setData(data.map((i) => (i.key === editing.key ? item : i)));
      } else {
        setData([...data, item]);
      }

      setOpen(false);
      setEditing(null);
      form.resetFields();
    });
  };

  const columns = [
    { title: "Ngày", dataIndex: "date" },
    { title: "Cân nặng (kg)", dataIndex: "weight" },
    { title: "Chiều cao (cm)", dataIndex: "height" },
    { title: "Nhịp tim", dataIndex: "heart" },
    { title: "Giờ ngủ", dataIndex: "sleep" },

    {
      title: "BMI",
      render: (_: any, r: any) => {
        const bmi = getBMI(r.weight, r.height);
        const tag = getTag(bmi);
        return (
          <Tag color={tag.color}>
            {bmi.toFixed(1)} - {tag.text}
          </Tag>
        );
      },
    },

    {
      title: "Action",
      render: (_: any, r: any) => (
        <Space>
          <Button
            onClick={() => {
              setEditing(r);
              form.setFieldsValue({
                ...r,
                date: dayjs(r.date),
              });
              setOpen(true);
            }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xóa dữ liệu?"
            onConfirm={() =>
              setData(data.filter((i) => i.key !== r.key))
            }
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Nhật ký sức khỏe">
      <Button
        type="primary"
        onClick={() => setOpen(true)}
        style={{ marginBottom: 16 }}
      >
        Thêm
      </Button>

      <Table columns={columns} dataSource={data} />

      <Modal
        title="Nhập dữ liệu"
        visible={open}
        onOk={submit}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Ngày" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="weight" label="Cân nặng">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="height" label="Chiều cao">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="heart" label="Nhịp tim">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="sleep" label="Giờ ngủ">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}