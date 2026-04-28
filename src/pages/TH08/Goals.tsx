import {
  Card,
  InputNumber,
  Progress,
  Row,
  Col,
  Button,
  Drawer,
  Form,
  Input,
  Select,
  DatePicker,
  Popconfirm,
  Segmented,
  Tag,
} from "antd";
import { useState } from "react";

export default function Goals() {
  const [goals, setGoals] = useState<any[]>([
    {
      id: 1,
      name: "Giảm cân",
      type: "Giảm cân",
      target: 70,
      current: 75,
      deadline: "2026-06-01",
      status: "doing",
    },
  ]);

  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("all");
  const [form] = Form.useForm();

  // ADD
  const addGoal = () => {
    form.validateFields().then((v) => {
      setGoals([
        ...goals,
        {
          ...v,
          id: Date.now(),
          current: 0,
          deadline: v.deadline.format("YYYY-MM-DD"),
        },
      ]);
      setVisible(false);
      form.resetFields();
    });
  };

  // FILTER
  const filtered =
    filter === "all"
      ? goals
      : goals.filter((g) => g.status === filter);

  return (
    <>
      {/* FILTER */}
      <Segmented
        options={[
          { label: "Tất cả", value: "all" },
          { label: "Đang làm", value: "doing" },
          { label: "Đã đạt", value: "done" },
        ]}
        onChange={(v) => setFilter(v as string)}
        style={{ marginBottom: 16 }}
      />

      {/* ADD BUTTON */}
      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm mục tiêu
      </Button>

      {/* LIST */}
      <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
        {filtered.map((g) => {
          const percent = g.target ? (g.current / g.target) * 100 : 0;

          return (
            <Col span={8} key={g.id}>
              <Card title={g.name} hoverable>
                <p>Loại: {g.type}</p>
                <p>Deadline: {g.deadline}</p>

                <Tag color={g.status === "done" ? "green" : "blue"}>
                  {g.status === "done" ? "Đã đạt" : "Đang thực hiện"}
                </Tag>

                <InputNumber
                  style={{ marginTop: 10, width: "100%" }}
                  value={g.current}
                  onChange={(v) =>
                    setGoals(
                      goals.map((i) =>
                        i.id === g.id
                          ? {
                              ...i,
                              current: v || 0,
                              status:
                                (v || 0) >= i.target ? "done" : "doing",
                            }
                          : i
                      )
                    )
                  }
                />

                <Progress
                  percent={Math.min(percent, 100)}
                  status={g.status === "done" ? "success" : "active"}
                  style={{ marginTop: 10 }}
                />

                <Popconfirm
                  title="Xóa mục tiêu?"
                  onConfirm={() =>
                    setGoals(goals.filter((i) => i.id !== g.id))
                  }
                >
                  <Button danger style={{ marginTop: 10 }}>
                    Xóa
                  </Button>
                </Popconfirm>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* DRAWER */}
      <Drawer
        title="Thêm mục tiêu"
        visible={visible}
        onClose={() => setVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên mục tiêu"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="type" label="Loại">
            <Select
              options={[
                { value: "Giảm cân" },
                { value: "Tăng cơ" },
                { value: "Sức bền" },
                { value: "Khác" },
              ]}
            />
          </Form.Item>

          <Form.Item name="target" label="Giá trị mục tiêu">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="deadline" label="Deadline">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái">
            <Select
              options={[
                { value: "doing", label: "Đang thực hiện" },
                { value: "done", label: "Đã đạt" },
              ]}
            />
          </Form.Item>

          {/* BUTTON SAVE */}
          <Button
            type="primary"
            onClick={addGoal}
            style={{ width: "100%" }}
          >
            Lưu mục tiêu
          </Button>
        </Form>
      </Drawer>
    </>
  );
}