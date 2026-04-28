import {
  Card,
  Row,
  Col,
  Input,
  Select,
  Tag,
  Modal,
  Button,
  Form,
  InputNumber,
  Popconfirm,
} from "antd";
import { useState } from "react";

export default function ExerciseLibrary() {
  const [data, setData] = useState<any[]>([
    {
      id: 1,
      name: "Push Up",
      muscle: "Chest",
      level: "Easy",
      desc: "Chống đẩy giúp phát triển ngực và tay",
      calo: 300,
    },
    {
      id: 2,
      name: "Squat",
      muscle: "Legs",
      level: "Medium",
      desc: "Bài tập chân cơ bản tăng sức mạnh",
      calo: 400,
    },
  ]);

  const [search, setSearch] = useState("");
  const [muscle, setMuscle] = useState("");
  const [level, setLevel] = useState("");

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const [addOpen, setAddOpen] = useState(false);
  const [form] = Form.useForm();

  // FILTER
  const filtered = data.filter((i) => {
    return (
      i.name.toLowerCase().includes(search.toLowerCase()) &&
      (muscle ? i.muscle === muscle : true) &&
      (level ? i.level === level : true)
    );
  });

  // ADD
  const addExercise = () => {
    form.validateFields().then((v) => {
      setData([
        ...data,
        {
          ...v,
          id: Date.now(),
        },
      ]);
      setAddOpen(false);
      form.resetFields();
    });
  };

  return (
    <>
      {/* FILTER */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Input
            placeholder="Search..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>

        <Col span={6}>
          <Select
            placeholder="Nhóm cơ"
            allowClear
            style={{ width: "100%" }}
            onChange={(v) => setMuscle(v)}
            options={[
              { value: "Chest" },
              { value: "Back" },
              { value: "Legs" },
              { value: "Shoulders" },
              { value: "Arms" },
              { value: "Core" },
              { value: "Full Body" },
            ]}
          />
        </Col>

        <Col span={6}>
          <Select
            placeholder="Độ khó"
            allowClear
            style={{ width: "100%" }}
            onChange={(v) => setLevel(v)}
            options={[
              { value: "Easy" },
              { value: "Medium" },
              { value: "Hard" },
            ]}
          />
        </Col>

        <Col span={6}>
          <Button type="primary" onClick={() => setAddOpen(true)}>
            Thêm bài tập
          </Button>
        </Col>
      </Row>

      {/* GRID */}
      <Row gutter={[16, 16]}>
        {filtered.map((e) => (
          <Col span={8} key={e.id}>
            <Card
              hoverable
              onClick={() => {
                setSelected(e);
                setOpen(true);
              }}
            >
              <h3>{e.name}</h3>
              <p>{e.muscle}</p>

              <Tag
                color={
                  e.level === "Easy"
                    ? "green"
                    : e.level === "Medium"
                    ? "gold"
                    : "red"
                }
              >
                {e.level}
              </Tag>

              <p style={{ marginTop: 10 }}>{e.desc}</p>
              <p>{e.calo} cal/giờ</p>

              {/* DELETE */}
              <Popconfirm
                title="Xóa bài tập?"
                onConfirm={(ev) => {
                  ev?.stopPropagation();
                  setData(data.filter((i) => i.id !== e.id));
                }}
              >
                <Button
                  danger
                  size="small"
                  style={{ marginTop: 10 }}
                  onClick={(ev) => ev.stopPropagation()}
                >
                  Xóa
                </Button>
              </Popconfirm>
            </Card>
          </Col>
        ))}
      </Row>

      {/* MODAL DETAIL */}
      <Modal
        title={selected?.name}
        visible={open}
        onCancel={() => setOpen(false)}
        footer={null}
      >
        {selected && (
          <>
            <p><b>Nhóm cơ:</b> {selected.muscle}</p>
            <p><b>Độ khó:</b> {selected.level}</p>
            <p><b>Mô tả:</b> {selected.desc}</p>
            <p><b>Calo/giờ:</b> {selected.calo}</p>
          </>
        )}
      </Modal>

      {/* ADD MODAL */}
      <Modal
        title="Thêm bài tập"
        visible={addOpen}
        onCancel={() => setAddOpen(false)}
        onOk={addExercise}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="muscle" label="Nhóm cơ">
            <Select
              options={[
                { value: "Chest" },
                { value: "Back" },
                { value: "Legs" },
                { value: "Shoulders" },
                { value: "Arms" },
                { value: "Core" },
                { value: "Full Body" },
              ]}
            />
          </Form.Item>

          <Form.Item name="level" label="Độ khó">
            <Select
              options={[
                { value: "Easy" },
                { value: "Medium" },
                { value: "Hard" },
              ]}
            />
          </Form.Item>

          <Form.Item name="desc" label="Mô tả">
            <Input />
          </Form.Item>

          <Form.Item name="calo" label="Calo/giờ">
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}