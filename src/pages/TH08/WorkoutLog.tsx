import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  Space,
  Popconfirm,
  Tag,
  Card,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";

export default function WorkoutLog() {
  const [data, setData] = useState<any[]>([
  {
    key: 1,
    date: "2026-04-25",
    type: "Cardio",
    duration: 30,
    calories: 250,
    note: "Chạy bộ công viên",
    status: "done",
  },
  {
    key: 2,
    date: "2026-04-26",
    type: "Strength",
    duration: 45,
    calories: 350,
    note: "Tập gym tay + ngực",
    status: "done",
  },
  {
    key: 3,
    date: "2026-04-27",
    type: "Yoga",
    duration: 20,
    calories: 120,
    note: "Thư giãn",
    status: "miss",
  },
]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [range, setRange] = useState<any>(null);

  const [form] = Form.useForm();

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

  // FILTER
  const filtered = data.filter((i) => {
    const matchSearch = i.type
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchType = typeFilter ? i.type === typeFilter : true;

    const matchDate =
      range && range.length === 2
        ? dayjs(i.date).isAfter(range[0]) &&
          dayjs(i.date).isBefore(range[1])
        : true;

    return matchSearch && matchType && matchDate;
  });

  const columns = [
    { title: "Ngày", dataIndex: "date" },
    { title: "Loại", dataIndex: "type" },
    { title: "Thời lượng", dataIndex: "duration" },
    { title: "Calo", dataIndex: "calories" },
    { title: "Ghi chú", dataIndex: "note" },

    {
      title: "Trạng thái",
      dataIndex: "status",
      render: (s: string) =>
        s === "done" ? (
          <Tag color="green">Hoàn thành</Tag>
        ) : (
          <Tag color="red">Bỏ lỡ</Tag>
        ),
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
            title="Xóa buổi tập?"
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
    <Card title="Workout Log">
      {/* FILTER */}
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Tìm theo tên..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <Select
          placeholder="Loại bài"
          allowClear
          style={{ width: 150 }}
          onChange={(v) => setTypeFilter(v)}
          options={[
            { value: "Cardio" },
            { value: "Strength" },
            { value: "Yoga" },
            { value: "HIIT" },
            { value: "Other" },
          ]}
        />

        <DatePicker.RangePicker
          onChange={(v) => setRange(v)}
        />

        <Button type="primary" onClick={() => setOpen(true)}>
          Thêm
        </Button>
      </Space>

      <Table columns={columns} dataSource={filtered} />

      {/* MODAL */}
      <Modal
        title="Buổi tập"
        visible={open}
        onOk={submit}
        onCancel={() => setOpen(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="date"
            label="Ngày"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="type" label="Loại">
            <Select
              options={[
                { value: "Cardio" },
                { value: "Strength" },
                { value: "Yoga" },
                { value: "HIIT" },
                { value: "Other" },
              ]}
            />
          </Form.Item>

          <Form.Item name="duration" label="Thời lượng">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="calories" label="Calo">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="note" label="Ghi chú">
            <Input />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái">
            <Select
              options={[
                { value: "done", label: "Hoàn thành" },
                { value: "miss", label: "Bỏ lỡ" },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}